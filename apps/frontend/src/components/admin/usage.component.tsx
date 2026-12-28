import React, { FC, ReactNode } from 'react';
import Link from 'next/link';
import clsx from 'clsx';

interface UsageResponse {
  billing: boolean;
  hidden: number;
  activeOrgs30: number;
  activeOrgs7: number;
  users: number;
  users7: number;
  users30: number;
  confirmed: number;
  published: number;
  published30: number;
  waiting: number;
  channels: number;
  channelOrgs: number;
  paid: number;
  daily: { day: string; signups: number; posts: number }[];
  funnel: { step: string; count: number }[];
  found: number;
  page: number;
  pages: number;
  rows: {
    id: string;
    name: string;
    email: string;
    createdAt: string;
    confirmed: boolean;
    lastPostAt: string | null;
    paid: boolean;
    channels: number;
    posts: number;
  }[];
}

const BOX =
  'border border-newTableBorder rounded-[8px] p-[16px] bg-newBgColorInner min-w-0';
const BUTTON =
  'inline-flex items-center h-[40px] px-[14px] rounded-[8px] border border-newTableBorder text-[14px] font-[600] hover:bg-boxHover';

const number = (value: number) => value.toLocaleString('id-ID');
const date = (value: string | null) =>
  value
    ? new Date(value).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'Asia/Jakarta',
      })
    : 'Belum ada';

const Card: FC<{
  label: string;
  value: string;
  note: string;
  main?: boolean;
}> = ({ label, value, note, main }) => (
  <div className={clsx(BOX, main && '!border-2 !border-btnPrimary')}>
    <div className="text-[14px] font-[600]">{label}</div>
    <div
      className={clsx(
        'font-[600] my-[4px]',
        // words such as "Belum dicatat" are not a figure
        /\d/.test(value) ? 'text-[28px]' : 'text-[18px] leading-[42px]'
      )}
    >
      {value}
    </div>
    <div className="text-[13px] text-textItemBlur">{note}</div>
  </div>
);

const Chart: FC<{
  title: string;
  unit: string;
  days: { day: string; value: number }[];
}> = ({ title, unit, days }) => {
  const total = days.reduce((sum, p) => sum + p.value, 0);
  const max = Math.max(...days.map((p) => p.value));
  return (
    <section className={BOX}>
      <h2 className="text-[16px] font-[600]">{title}</h2>
      <p className="text-[13px] text-textItemBlur">
        {number(total)} {unit} dalam 30 hari, paling banyak {number(max)} sehari
      </p>
      <div
        className="flex items-end gap-[3px] h-[130px] mt-[16px] border-b border-newTableBorder"
        role="img"
        aria-label={`${title}: ${number(total)} ${unit} dalam 30 hari`}
      >
        {days.map((p) => (
          <div
            key={p.day}
            title={`${date(p.day)}: ${number(p.value)} ${unit}`}
            className="flex-1 bg-btnPrimary rounded-t-[2px]"
            style={{ height: max ? `${(p.value / max) * 100}%` : 0 }}
          />
        ))}
      </div>
      <div className="flex justify-between text-[12px] text-textItemBlur mt-[6px]">
        <span>{date(days[0].day)}</span>
        <span>{date(days[days.length - 1].day)}</span>
      </div>
    </section>
  );
};

const Cell: FC<{ children: ReactNode; end?: boolean; head?: boolean }> = ({
  children,
  end,
  head,
}) => {
  const Tag = head ? 'th' : 'td';
  return (
    <Tag
      className={clsx(
        'py-[10px] pe-[14px] border-b border-newTableBorder',
        end ? 'text-end tabular-nums' : 'text-start',
        head && 'font-[600]'
      )}
    >
      {children}
    </Tag>
  );
};

export const UsageComponent: FC<{
  data: UsageResponse;
  search: string;
  all: boolean;
}> = ({ data, search, all }) => {
  const link = (page: number, showAll = all, query = search) => {
    const params = new URLSearchParams({
      ...(query ? { cari: query } : {}),
      ...(showAll ? { semua: '1' } : {}),
      ...(page > 1 ? { hal: String(page) } : {}),
    }).toString();
    return `/admin${params ? `?${params}` : ''}`;
  };

  return (
    <div className="bg-newBgColorInner flex-1 min-w-0 flex-col flex p-[20px] mobile:p-[12px] gap-[16px] text-newTextColor">
      <div className="flex flex-wrap items-center justify-between gap-[12px]">
        <p className="text-[14px] text-textItemBlur">
          {all
            ? 'Akun uji, demo, dan tim ikut dihitung.'
            : `${number(
                data.hidden
              )} akun uji, demo, dan tim tidak dihitung.`}{' '}
          <Link href={link(1, !all)} className="underline text-newTextColor">
            {all ? 'Sembunyikan' : 'Tampilkan'}
          </Link>
        </p>
        <Link href="/launches" className={BUTTON}>
          Kembali ke aplikasi
        </Link>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,270px),1fr))] gap-[12px]">
        <Card
          main
          label="Ruang kerja aktif"
          value={number(data.activeOrgs30)}
          note={`Menjadwalkan atau menerbitkan minimal 1 konten dalam 30 hari. ${number(
            data.activeOrgs7
          )} dalam 7 hari`}
        />
        <Card
          label="Total pengguna"
          value={number(data.users)}
          note={`${number(data.users7)} baru 7 hari, ${number(
            data.users30
          )} baru 30 hari, ${number(data.confirmed)} email terkonfirmasi`}
        />
        <Card
          label="Konten terbit"
          value={number(data.published)}
          note={`${number(data.published30)} dalam 30 hari`}
        />
        <Card
          label="Konten menunggu terbit"
          value={number(data.waiting)}
          note="Sudah dijadwalkan, waktunya belum tiba"
        />
        <Card
          label="Channel terhubung"
          value={number(data.channels)}
          note={`Di ${number(data.channelOrgs)} ruang kerja`}
        />
        <Card
          label="Login terakhir"
          value="Belum dicatat"
          note="Aplikasi belum menyimpan kapan pengguna terakhir membuka akun"
        />
        <Card
          label="Paket berbayar aktif"
          value={number(data.paid)}
          note={
            data.billing
              ? 'Nilai pendapatan belum dicatat di aplikasi'
              : 'Pembayaran di aplikasi belum diaktifkan, pendapatan Rp0'
          }
        />
        <Card
          label="Batas gratis tersentuh"
          value={data.billing ? 'Belum dicatat' : 'Belum ada batas'}
          note={
            data.billing
              ? 'Aplikasi belum menyimpan kapan batas paket tersentuh'
              : 'Semua akun memakai fitur penuh tanpa batas'
          }
        />
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-[12px]">
        <Chart
          title="Pendaftar per hari"
          unit="pendaftar"
          days={data.daily.map((p) => ({ day: p.day, value: p.signups }))}
        />
        <Chart
          title="Konten dijadwalkan per hari"
          unit="konten"
          days={data.daily.map((p) => ({ day: p.day, value: p.posts }))}
        />
      </div>

      <section className={BOX}>
        <h2 className="text-[16px] font-[600]">Dari daftar sampai membayar</h2>
        <table className="w-full text-[14px] mt-[8px]">
          <thead>
            <tr>
              <Cell head>Tahap</Cell>
              <Cell head end>
                Pengguna
              </Cell>
              <Cell head end>
                Dari yang daftar
              </Cell>
            </tr>
          </thead>
          <tbody>
            {data.funnel.map((p) => (
              <tr key={p.step}>
                <Cell>{p.step}</Cell>
                <Cell end>{number(p.count)}</Cell>
                <Cell end>
                  {data.users ? Math.round((p.count / data.users) * 100) : 0}%
                </Cell>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className={BOX}>
        <h2 className="text-[16px] font-[600]">Pengguna</h2>
        <form action="/admin" className="flex gap-[8px] my-[12px]">
          {all && <input type="hidden" name="semua" value="1" />}
          <input
            type="search"
            name="cari"
            defaultValue={search}
            placeholder="Cari nama atau email"
            aria-label="Cari nama atau email"
            className="h-[40px] w-full max-w-[320px] min-w-0 px-[12px] rounded-[8px] border border-newTableBorder bg-newBgColorInner text-[14px]"
          />
          <button type="submit" className={BUTTON}>
            Cari
          </button>
        </form>
        {data.rows.length ? (
          <div className="overflow-x-auto">
            <table className="w-full text-[14px] whitespace-nowrap">
              <thead>
                <tr>
                  <Cell head>Pengguna</Cell>
                  <Cell head>Daftar</Cell>
                  <Cell head>Konten terakhir</Cell>
                  <Cell head>Paket</Cell>
                  <Cell head end>
                    Channel
                  </Cell>
                  <Cell head end>
                    Konten
                  </Cell>
                </tr>
              </thead>
              <tbody>
                {data.rows.map((p) => (
                  <tr key={p.id}>
                    <Cell>
                      <div className="font-[600]">{p.name || 'Tanpa nama'}</div>
                      <div className="text-[13px] text-textItemBlur">
                        {p.email}
                        {!p.confirmed && ' (belum konfirmasi)'}
                      </div>
                    </Cell>
                    <Cell>{date(p.createdAt)}</Cell>
                    <Cell>{date(p.lastPostAt)}</Cell>
                    <Cell>{p.paid ? 'Berbayar' : 'Gratis'}</Cell>
                    <Cell end>{number(p.channels)}</Cell>
                    <Cell end>{number(p.posts)}</Cell>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-[14px] text-textItemBlur">
            Tidak ada pengguna yang cocok.
          </p>
        )}
        <div className="flex flex-wrap items-center gap-[12px] mt-[12px] text-[14px]">
          <span className="text-textItemBlur">
            {number(data.found)} pengguna, halaman {data.page} dari {data.pages}
          </span>
          {data.page > 1 && (
            <Link href={link(data.page - 1)} className={BUTTON}>
              Sebelumnya
            </Link>
          )}
          {data.page < data.pages && (
            <Link href={link(data.page + 1)} className={BUTTON}>
              Berikutnya
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};
