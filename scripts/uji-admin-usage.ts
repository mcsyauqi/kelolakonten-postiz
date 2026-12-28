// Jalankan: npx tsx --tsconfig tsconfig.base.json scripts/uji-admin-usage.ts
// Uji kecil tanpa DB: izin pemilik dan hitungan getUsage dengan baris tiruan.
import assert from 'node:assert';
import { AdminStatsService } from '@gitroom/nestjs-libraries/database/prisma/admin-stats/admin-stats.service';
const u = (email: string, activated = true, providerName = 'LOCAL') =>
  ({ email, activated, providerName } as any);
assert(AdminStatsService.isOwner(u('syauqi@creativism.id')));
for (const x of [
  u('syauqi@creativism.id', false),
  u('syauqi@creativism.id', true, 'GITHUB'),
  u('syauqi@creativism.id.contoh.com'),
  u('biasa@contoh.co.id'),
  undefined,
])
  assert(!AdminStatsService.isOwner(x));
const now = new Date('2026-12-28T10:00:00Z'),
  ago = (d: number) => new Date(now.getTime() - d * 864e5);
const user = (id: string, email: string, d: number, activated = true) => ({
  id,
  name: null,
  email,
  activated,
  createdAt: ago(d),
  organizations: [
    { role: 'SUPERADMIN', organization: { id: 'o' + id, name: 'Usaha ' + id } },
  ],
});
const post = (o: string, state: string, c: number, p = c) => ({
  organizationId: o,
  state,
  createdAt: ago(c),
  publishDate: ago(p),
});
const rows = {
  users: [
    user('1', 'a@contoh.co.id', 2),
    user('2', 'b@contoh.co.id', 40),
    user('3', 'tim@creativism.id', 1),
    user('4', 'c@contoh.co.id', 10, false),
  ],
  posts: [
    post('o1', 'PUBLISHED', 1),
    post('o1', 'QUEUE', 0, -2),
    post('o1', 'ERROR', 1),
    post('o2', 'PUBLISHED', 35),
    post('o2', 'DRAFT', 1),
    post('o3', 'PUBLISHED', 1),
  ],
  integrations: [{ organizationId: 'o1' }, { organizationId: 'o3' }],
  subscriptions: [],
};
(async () => {
  const s = new AdminStatsService({ getUsageRows: async () => rows } as any);
  const r = await s.getUsage(
    { includeInternal: false, search: '', page: 1 },
    now
  );
  assert.deepEqual(
    [
      r.activeOrgs30,
      r.users,
      r.hidden,
      r.users7,
      r.users30,
      r.confirmed,
      r.published,
      r.published30,
      r.waiting,
      r.channels,
      r.paid,
    ],
    [1, 3, 1, 1, 2, 2, 2, 1, 1, 1, 0]
  );
  assert.deepEqual(
    r.funnel.map((f) => f.count),
    [3, 2, 1, 2, 1, 0]
  );
  assert.equal(r.daily.length, 30);
  assert.equal(r.daily[29].day, '2026-12-28');
  assert.equal(
    (await s.getUsage({ includeInternal: true, search: 'tim@', page: 9 }, now))
      .rows.length,
    1
  );
  assert(!/password|token/.test(JSON.stringify(r)));
  console.log('uji usage lulus');
})();
