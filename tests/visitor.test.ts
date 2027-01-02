import test from 'node:test';
import assert from 'node:assert/strict';
import { visitorKey } from '../src/lib/visitor.ts';

test('keeps IPv4 addresses whole', () => {
  assert.equal(visitorKey('203.0.113.7'), '203.0.113.7');
  assert.equal(visitorKey('::ffff:203.0.113.7'), '203.0.113.7');
});
test('groups IPv6 addresses by their /64 block', () => {
  assert.equal(visitorKey('2001:db8:85a3:42:1:2:3:4'), '2001:db8:85a3:42::/64');
  assert.equal(visitorKey('2001:DB8:85A3:0042:ffff:0:0:9'), '2001:db8:85a3:42::/64');
  assert.equal(visitorKey('2001:db8::1'), '2001:db8:0:0::/64');
  assert.equal(visitorKey('2001:db8:85a3:42::9'), '2001:db8:85a3:42::/64');
});
