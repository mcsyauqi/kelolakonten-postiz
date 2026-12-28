import { Injectable } from '@nestjs/common';
import { Provider, Role, State, User } from '@prisma/client';
import {
  AdminStatsRepository,
  OrgActivityParams,
  StatsParams,
} from '@gitroom/nestjs-libraries/database/prisma/admin-stats/admin-stats.repository';

export interface UsageParams {
  includeInternal: boolean;
  search: string;
  page: number;
}

const OWNER_EMAIL = 'syauqi@creativism.id';
const INTERNAL_EMAIL =
  /@(creativism\.id|kelolakonten\.com|mcsyauqi\.com|mailinator\.com|example\.(com|org))$|^(qa|e2e)|\+(qa|e2e|test|tes|uji)|^(ahmadthariqsyauqi|mcsyauqi)(\+.*)?@gmail\.com$/;
const DAY = 24 * 60 * 60 * 1000;
const WIB = 7 * 60 * 60 * 1000;
const USERS_PER_PAGE = 20;

const wibDay = (date: Date) =>
  new Date(date.getTime() + WIB).toISOString().slice(0, 10);

@Injectable()
export class AdminStatsService {
  constructor(private _adminStatsRepository: AdminStatsRepository) {}

  // Platform owner: read-only usage page. Deliberately not isSuperAdmin, which
  // also allows impersonating customers. LOCAL + activated means the address was
  // confirmed by email, a social login may carry an address nobody verified.
  static isOwner(user?: Pick<User, 'email' | 'activated' | 'providerName'>) {
    return (
      user?.email?.toLowerCase() === OWNER_EMAIL &&
      user.activated === true &&
      user.providerName === Provider.LOCAL
    );
  }

  getStats(params: StatsParams) {
    return this._adminStatsRepository.getStats(params);
  }

  getOrgActivity(params: OrgActivityParams) {
    return this._adminStatsRepository.getOrgActivity(params);
  }

  async getUsage(params: UsageParams, now = new Date()) {
    const { users, posts, integrations, subscriptions } =
      await this._adminStatsRepository.getUsageRows();

    const shown = users.filter(
      (user) =>
        params.includeInternal || !INTERNAL_EMAIL.test(user.email.toLowerCase())
    );
    const ownedOrg = (user: (typeof users)[number]) =>
      user.organizations.find((org) => org.role === Role.SUPERADMIN)
        ?.organization;
    const orgIds = new Set(
      shown.map((user) => ownedOrg(user)?.id).filter((id) => !!id)
    );
    const since = (date: Date, days: number) =>
      date <= now && date.getTime() >= now.getTime() - days * DAY;

    // drafts and failed posts are not usage
    const used = posts.filter(
      (post) =>
        orgIds.has(post.organizationId) &&
        (post.state === State.QUEUE || post.state === State.PUBLISHED)
    );
    const published = used.filter((post) => post.state === State.PUBLISHED);
    const channels = integrations.filter((p) => orgIds.has(p.organizationId));
    const paid = subscriptions.filter((p) => orgIds.has(p.organizationId));
    const activeOrgs = (days: number) =>
      new Set(
        used
          .filter(
            (post) =>
              since(post.createdAt, days) ||
              (post.state === State.PUBLISHED && since(post.publishDate, days))
          )
          .map((post) => post.organizationId)
      ).size;

    const daily = Array.from({ length: 30 }, (_, i) => ({
      day: wibDay(new Date(now.getTime() - (29 - i) * DAY)),
      signups: 0,
      posts: 0,
    }));
    const perDay = new Map(daily.map((p) => [p.day, p]));
    for (const user of shown) {
      const day = perDay.get(wibDay(user.createdAt));
      if (day) day.signups++;
    }
    for (const post of used) {
      const day = perDay.get(wibDay(post.createdAt));
      if (day) day.posts++;
    }

    const daysPerOrg = new Map<string, Set<string>>();
    const countPerOrg = new Map<string, number>();
    const lastPerOrg = new Map<string, Date>();
    for (const post of used) {
      const id = post.organizationId;
      daysPerOrg.set(
        id,
        (daysPerOrg.get(id) || new Set<string>()).add(wibDay(post.createdAt))
      );
      countPerOrg.set(id, (countPerOrg.get(id) || 0) + 1);
      const last = lastPerOrg.get(id);
      if (!last || post.createdAt > last) lastPerOrg.set(id, post.createdAt);
    }
    const channelsPerOrg = new Map<string, number>();
    for (const channel of channels) {
      channelsPerOrg.set(
        channel.organizationId,
        (channelsPerOrg.get(channel.organizationId) || 0) + 1
      );
    }
    const paidOrgs = new Set(paid.map((p) => p.organizationId));
    const usersWith = (check: (orgId: string) => boolean) =>
      shown.filter((user) => check(ownedOrg(user)?.id || '')).length;

    const search = params.search.trim().toLowerCase();
    const found = shown.filter((user) =>
      [user.email, user.name, ownedOrg(user)?.name].some((text) =>
        text?.toLowerCase().includes(search)
      )
    );
    const pages = Math.max(1, Math.ceil(found.length / USERS_PER_PAGE));
    const page = Math.min(pages, Math.max(1, params.page || 1));

    return {
      billing: !!process.env.STRIPE_PUBLISHABLE_KEY,
      hidden: users.length - shown.length,
      activeOrgs30: activeOrgs(30),
      activeOrgs7: activeOrgs(7),
      users: shown.length,
      users7: shown.filter((user) => since(user.createdAt, 7)).length,
      users30: shown.filter((user) => since(user.createdAt, 30)).length,
      confirmed: shown.filter((user) => user.activated).length,
      published: published.length,
      published30: published.filter((p) => since(p.publishDate, 30)).length,
      waiting: used.filter(
        (p) => p.state === State.QUEUE && p.publishDate > now
      ).length,
      channels: channels.length,
      channelOrgs: channelsPerOrg.size,
      paid: paid.length,
      daily,
      funnel: [
        { step: 'Daftar', count: shown.length },
        {
          step: 'Email terkonfirmasi',
          count: shown.filter((user) => user.activated).length,
        },
        {
          step: 'Menghubungkan channel',
          count: usersWith((id) => channelsPerOrg.has(id)),
        },
        {
          step: 'Menjadwalkan konten pertama',
          count: usersWith((id) => countPerOrg.has(id)),
        },
        {
          step: 'Menjadwalkan lagi di hari lain',
          count: usersWith((id) => (daysPerOrg.get(id)?.size || 0) >= 2),
        },
        { step: 'Berbayar', count: usersWith((id) => paidOrgs.has(id)) },
      ],
      found: found.length,
      page,
      pages,
      rows: found
        .slice((page - 1) * USERS_PER_PAGE, page * USERS_PER_PAGE)
        .map((user) => {
          const org = ownedOrg(user);
          return {
            id: user.id,
            name: user.name || org?.name || '',
            email: user.email,
            createdAt: user.createdAt,
            confirmed: user.activated,
            lastPostAt: lastPerOrg.get(org?.id || '') || null,
            paid: paidOrgs.has(org?.id || ''),
            channels: channelsPerOrg.get(org?.id || '') || 0,
            posts: countPerOrg.get(org?.id || '') || 0,
          };
        }),
    };
  }
}
