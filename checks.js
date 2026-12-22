// ТИМЧАСОВО: підключіть на час перевірки й видаліть перед комітом.
import { pluralize, formatDate, buildDetailsUrl, formatReps } from './format.js';
import { findItem } from './details.js';
const F = { one: 'вправа', few: 'вправи', many: 'вправ', other: 'вправи' };
console.assert(pluralize(1, F) === 'вправа', '1');
console.assert(pluralize(2, F) === 'вправи', '2');
console.assert(pluralize(5, F) === 'вправ', '5');
console.assert(pluralize(11, F) === 'вправ', '11');
console.assert(pluralize(21, F) === 'вправа', '21');
console.assert(pluralize(22, F) === 'вправи', '22');
console.assert(pluralize(111, F) === 'вправ', '111');
console.assert(formatDate('2026-02-14').includes('14'), 'дата 14 лютого');
console.assert(buildDetailsUrl('ex 1&2') === 'details.html?id=ex+1%262', 'адреса');
console.assert(findItem([{ id: 'a' }], 'b') === undefined, 'findItem');
console.assert(formatReps(15).endsWith('разів'), 'formatReps');
console.log('Перевірки завершено');
