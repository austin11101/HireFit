import { spawn } from 'node:child_process'
import assert from 'node:assert/strict'

const [container, database, user] = process.argv.slice(2)
if (!/^hirefit-fixture-[a-z0-9-]+$/.test(container ?? '') ||
    !/^hirefit_fixture_[a-z0-9_]+$/.test(database ?? '') ||
    user !== 'fixture_runner') throw new Error('Explicit disposable fixture identity required')

function session() {
  if (!process.env.HIREFIT_FIXTURE_PASSWORD) throw new Error('Fixture password required')
  const child = spawn('docker', ['exec', '-i', '-e', 'PGPASSWORD=' + process.env.HIREFIT_FIXTURE_PASSWORD, container, 'psql', '-X', '-qAt', '-v', 'ON_ERROR_STOP=1',
    '-U', user, '-d', database], { stdio: ['pipe', 'pipe', 'pipe'] })
  let out = '', err = ''
  child.stdout.on('data', d => { out += d })
  child.stderr.on('data', d => { err += d })
  const done = new Promise((resolve, reject) => {
    child.on('error', reject)
    child.on('close', code => resolve({ code, out, err }))
  })
  return { child, done, output: () => out }
}
async function sql(statement, expected = 0) {
  const s = session()
  s.child.stdin.end(statement)
  const r = await s.done
  if (expected === 0) assert.equal(r.code, 0, r.err)
  else { assert.notEqual(r.code, 0); assert.match(r.err, expected) }
  return r.out.trim()
}
const prefix = 'SET search_path TO hirefit_test_v1, pg_catalog;\n'
const run = (s, expected) => sql(prefix + s, expected)
async function test(name, fn) {
  try { await fn(); console.log('PASS', name) }
  catch (e) { console.error('FAIL', name, e.message); process.exitCode = 1 }
}
await test('identity preflight', async () => {
  const result = await sql("SELECT current_database() || '|' || current_user || '|' || current_setting('server_version_num');")
  const [db, role, version] = result.split('|')
  assert.equal(db, database); assert.equal(role, user)
  assert.equal(Math.floor(Number(version) / 10000), 18)
})
if (process.exitCode) throw new Error('Identity preflight failed')
await test('synthetic fixture setup', () => run(`
BEGIN;
INSERT INTO organisations VALUES (10),(20);
INSERT INTO candidates VALUES (101),(102);
INSERT INTO actors VALUES (201),(202);
INSERT INTO memberships VALUES (201,10,true),(202,20,true);
INSERT INTO vacancies VALUES (301,10,true),(302,20,true);
INSERT INTO vacancy_versions VALUES (301,1,'{}'),(302,1,'{}');
INSERT INTO cv_versions VALUES (401,101,1,true,'synthetic'),(402,102,1,true,'synthetic'),(403,101,2,false,'synthetic');
COMMIT;`))
if (process.exitCode) throw new Error('Fixture setup failed')
await test('nullable CV and foreign ownership', async () => {
  await run("INSERT INTO applications VALUES (501,101,301,'submitted',1,NULL,NULL,NULL);")
  await run("INSERT INTO applications VALUES (502,102,302,'submitted',1,402,NULL,NULL);", /check constraint/i)
  await run("INSERT INTO applications VALUES (503,102,302,'submitted',1,401,1,NULL);", /foreign key/i)
  await run("INSERT INTO applications VALUES (504,102,302,'submitted',1,402,1,501);", /foreign key/i)
})
await test('active uniqueness across four states', async () => {
  for (const status of ['submitted','under_review','shortlisted','offered']) {
    await run(`UPDATE applications SET status='${status}' WHERE id=501;`)
    await run("INSERT INTO applications VALUES (505,101,301,'submitted',1,NULL,NULL,NULL);", /unique constraint/i)
  }
  await run("UPDATE applications SET status='withdrawn' WHERE id=501;")
})
await test('rollback leaves no partial writes', async () => {
  await run("BEGIN; INSERT INTO applications VALUES (506,102,302,'submitted',1,402,1,NULL); INSERT INTO request_receipts VALUES (202,'submit','rollback','f',506); ROLLBACK;")
  assert.equal(await run("SELECT count(*) FROM applications WHERE id=506;"), '0')
  assert.equal(await run("SELECT count(*) FROM request_receipts WHERE request_key='rollback';"), '0')
})
await test('assessment composite ownership', async () => {
  await run("INSERT INTO assessments VALUES (601,501,101,301,401,1,1,'c1','e1','{}','{}');")
  await run("INSERT INTO assessments VALUES (602,501,101,301,402,1,1,'c1','e1','{}','{}');", /foreign key/i)
  await run("INSERT INTO assessments VALUES (603,501,101,301,401,1,2,'c1','e1','{}','{}');", /foreign key/i)
})
await test('receipt uniqueness and scoped simulated lookup', async () => {
  await run("INSERT INTO request_receipts VALUES (201,'submit','key','fp',501);")
  await run("INSERT INTO request_receipts VALUES (201,'submit','key','different',501);", /unique constraint/i)
  assert.equal(await run("SELECT count(*) FROM request_receipts WHERE actor_id=202 AND operation='submit' AND request_key='key';"), '0')
})
await test('tenant query simulation only', async () => {
  const q = "SELECT count(*) FROM applications a JOIN vacancies v ON v.id=a.vacancy_id JOIN memberships m ON m.organisation_id=v.organisation_id WHERE m.actor_id=201 AND m.can_review;"
  assert.equal(await run(q), '1')
  await run("UPDATE memberships SET can_review=false WHERE actor_id=201;")
  assert.equal(await run(q), '0')
})
await test('worker conditional claim and replay simulation', async () => {
  await run("INSERT INTO work_items VALUES (701,501,'input1','{}',0,NULL,'pending',NULL);")
  const claim = "UPDATE work_items SET state='running',claim_token='claim1',attempt=attempt+1 WHERE id=701 AND state='pending' RETURNING id;"
  assert.equal(await run(claim), '701')
  assert.equal(await run(claim), '')
  assert.equal(await run("UPDATE work_items SET state='done',result='{}' WHERE id=701 AND state='running' AND claim_token='wrong' RETURNING id;"), '')
  assert.equal(await run("UPDATE work_items SET state='done',result='{}' WHERE id=701 AND state='running' AND claim_token='claim1' RETURNING id;"), '701')
  assert.equal(await run("UPDATE work_items SET state='done' WHERE id=701 AND state='running' RETURNING id;"), '')
})
await test('concurrent unique insert waits on transaction', async () => {
  const first = session()
  first.child.stdin.write(prefix + "BEGIN; INSERT INTO applications VALUES (801,102,302,'submitted',1,402,1,NULL); SELECT 'READY';\n")
  const deadline = Date.now() + 10000
  while (!first.output().includes('READY') && Date.now() < deadline) await new Promise(r => setTimeout(r, 25))
  if (!first.output().includes('READY')) { first.child.stdin.end('ROLLBACK;\n'); throw new Error('first session did not acquire lock') }
  const second = session()
  second.child.stdin.end(prefix + "SET lock_timeout='5s'; INSERT INTO applications VALUES (802,102,302,'submitted',1,402,1,NULL);")
  await new Promise(r => setTimeout(r, 250))
  first.child.stdin.end('COMMIT;\n')
  const [a,b] = await Promise.all([first.done,second.done])
  assert.equal(a.code, 0, a.err); assert.notEqual(b.code, 0); assert.match(b.err, /unique constraint/i)
  assert.equal(await run("SELECT count(*) FROM applications WHERE candidate_id=102 AND vacancy_id=302;"), '1')
})
await test('row lock contention and rollback release', async () => {
  const first = session()
  first.child.stdin.write(prefix + "BEGIN; SELECT id FROM vacancies WHERE id=301 FOR UPDATE; SELECT 'LOCKED';\n")
  const deadline = Date.now() + 10000
  while (!first.output().includes('LOCKED') && Date.now() < deadline) await new Promise(r => setTimeout(r, 25))
  if (!first.output().includes('LOCKED')) { first.child.stdin.end('ROLLBACK;\n'); throw new Error('lock not acquired') }
  try {
    await run("BEGIN; SET LOCAL lock_timeout='300ms'; SELECT id FROM vacancies WHERE id=301 FOR UPDATE; COMMIT;", /lock timeout/i)
  } finally { first.child.stdin.end('ROLLBACK;\n') }
  const result = await first.done
  assert.equal(result.code, 0, result.err)
  assert.equal(await run("BEGIN; SELECT id FROM vacancies WHERE id=301 FOR UPDATE NOWAIT; ROLLBACK;"), '301')
})
console.log('Fixture-only database tests complete. Application authorization and worker durability require separate verification.')
