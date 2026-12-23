import test from 'node:test'
import assert from 'node:assert/strict'
import { groupUnreadMessages, uniqueMessages } from '../src/messageLogic.ts'

test('unread notifications group by conversation without double counting', () => {
  const rows = [
    { id: '1', conversationId: 'a', createdAt: '2026-01-01', unread: true },
    { id: '2', conversationId: 'a', createdAt: '2026-01-02', unread: true },
    { id: '2', conversationId: 'a', createdAt: '2026-01-02', unread: true },
    { id: '3', conversationId: 'b', createdAt: '2026-01-03', unread: false },
  ]
  assert.deepEqual(groupUnreadMessages(rows), [{ conversationId: 'a', createdAt: '2026-01-02', unread: 2 }])
})

test('overlapping history pages retain the first chronological occurrence', () => {
  assert.deepEqual(uniqueMessages([{ id: '1' }, { id: '2' }, { id: '2' }, { id: '3' }]).map(m => m.id), ['1', '2', '3'])
})
