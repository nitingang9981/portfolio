/** The part of an address that identifies one visitor: the whole IPv4 address, or the /64 block of an IPv6 address,
 * since one connection can switch freely between addresses inside its /64. */
export function visitorKey(address: string): string {
  const a = address.trim().toLowerCase();
  if (!a.includes(':')) return a;
  const v4 = a.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
  if (v4) return v4[1];
  const [head, tail = ''] = a.split('::');
  const left = head ? head.split(':') : [];
  const right = a.includes('::') && tail ? tail.split(':') : [];
  const groups = a.includes('::') ? [...left, ...Array(8 - left.length - right.length).fill('0'), ...right] : left;
  return groups.slice(0, 4).map((g) => g.replace(/^0+(?=.)/, '')).join(':') + '::/64';
}
