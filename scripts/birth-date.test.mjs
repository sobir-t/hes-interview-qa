import test from 'node:test';
import assert from 'node:assert/strict';
import { formatBirthDate, parseBirthDate } from '../lib/birth-date.ts';

test('birth dates round-trip without a timezone shift', () => {
  for (const tz of ['America/Chicago', 'UTC', 'Asia/Tashkent']) {
    process.env.TZ = tz;
    assert.equal(formatBirthDate(new Date('1991-08-12T00:00:00Z')), '08/12/1991');
    assert.equal(parseBirthDate('08/12/1991').toISOString(), '1991-08-12T00:00:00.000Z');
  }
});

test('calendar validation respects leap years', () => {
  assert.equal(parseBirthDate('02/29/2025'), null);
  assert.equal(formatBirthDate(parseBirthDate('2-29-2024')), '02/29/2024');
});
