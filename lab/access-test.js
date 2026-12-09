'use strict';
const assert = require('node:assert/strict');

const grades = Object.freeze([
  { id: 101, student: 's1', teacher: 't1' },
  { id: 102, student: 's2', teacher: 't2' }
]);
const actors = Object.freeze({
  s1: { id: 's1', role: 'student' },
  t1: { id: 't1', role: 'teacher' },
  admin: { id: 'a', role: 'admin' },
  guest: { id: 'g', role: 'guest' }
});

// actor представляет доверенный контекст; результат — решение, не оценка.
function authorizeGradeRead(actor, id) {
  if (!actor) return 401;
  const item = grades.find(r => r.id === id);
  if (!item) return 404;
  if (actor.role === 'admin') return 200;
  if (actor.role === 'student' && actor.id === item.student) return 200;
  if (actor.role === 'teacher' && actor.id === item.teacher) return 200;
  return 403;
}

const cases = [
  ['P1', actors.s1, 101, 200], ['P2', actors.s1, 102, 403],
  ['P3', actors.t1, 101, 200], ['P4', actors.t1, 102, 403],
  ['P5', actors.admin, 102, 200], ['P6', null, 101, 401],
  ['P7', actors.s1, 999, 404], ['P8', actors.guest, 101, 403],
];
for (const [name, actor, id, expected] of cases) {
  const actual = authorizeGradeRead(actor, id);
  assert.equal(actual, expected, name);
  console.log(`${name}: ${actual} (ожидалось ${expected})`);
}
console.log(`${cases.length}/${cases.length}: решения совпали с политикой`);
