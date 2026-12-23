"""Offline inventory and key checks. No PHP loading, SQL execution or database driver."""
from pathlib import Path
import re, hashlib
p=Path(__file__).resolve().parents[1]
base=next((p.parent/'docs').glob('HF-DB-002*v1.5.md')).read_text(encoding='utf-8')
names=re.findall(r'^\d+\. '+chr(96)+r'(\w+)'+chr(96)+r'$',base,re.M)[:46]
prefix=p/'HF-MVP-023-R16'
files=sorted((p/'verification/r16-migrations').glob('*.php'))
assert len(files)==8 and len(set(names))==46
manifest=''.join(hashlib.sha256(f.read_bytes()).hexdigest()+'  '+f.name+'\n' for f in files)
assert manifest==Path(str(prefix)+'-MIGRATION-CHECKSUMS.txt').read_text()
sql='\n'.join(f.read_text() for f in files)
tables=re.findall(r'CREATE TABLE (\w+)',sql)
assert len(tables)==len(set(tables))==33 and len(set(tables)&set(names))==12
erd=Path(str(prefix)+'-ERD.md').read_text(encoding='utf-8')
assert all(re.search(r'^    '+t+r'$',erd,re.M) for t in tables)
def body(t):
 return ' '.join(re.findall(r'(?:CREATE|ALTER) TABLE '+t+r'\b[^;]*',sql))
refs=re.findall(r'REFERENCES (\w+)\s*\(([^)]+)\)',sql)
assert len(refs)==erd.count('--')==82
for t,c in refs:
 assert t in tables
 if ',' in c:
  assert 'UNIQUE('+re.sub(r'\s+','',c)+')' in re.sub(r'\s+','',body(t)),(t,c)
alias={11:'project_experiences',19:'candidate_cvs',20:'candidate_cv_versions',25:'job_descriptions',32:'application_events',46:'audit_events'}
rows=[]
used=set()
for i,n in enumerate(names,1):
 m=re.search(r'^## ([\d.]+) '+n+r'\s*$(.*?)(?=^## |\Z)',base,re.M|re.S)
 assert m,n
 cols=re.findall(r'^\| (\w+) \| [^|]+\| (?:Yes|No) \|',m[2],re.M)
 assert cols,n
 t=alias.get(i,n)
 missing='Entire relation'
 if t in tables:
  used.add(t)
  actual=re.findall(r'\b(\w+)\s+(?:bigint|varchar|text|integer|jsonb|timestamptz|char|boolean)\b',body(t),re.I)
  missing=', '.join(c for c in cols if c not in actual) or 'No name gap'
 else: t='Deferred'
 rows.append(f'| B{i:02} | {n} §{m[1]} | {t} | {missing} |')
print('\n'.join(rows))
print('Additional structures:',', '.join(sorted(set(tables)-used)))
