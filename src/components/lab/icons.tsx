import type { ReactNode } from 'react';

/** 목업(app.js)의 아이콘 세트를 그대로 옮긴 것 */
const s = (children: ReactNode, extra: Record<string, unknown> = {}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...extra}
  >
    {children}
  </svg>
);

export const I = {
  check: s(<path d="m5 12.5 4.5 4.5L19 7.5" />, { strokeWidth: 2.2 }),
  arrow: s(<><path d="M5 12h14M13 6l6 6-6 6" /></>, { strokeWidth: 2 }),
  ext: s(
    <>
      <path d="M14 4h6v6M20 4l-9 9M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" />
    </>,
    { strokeWidth: 1.9 },
  ),
  clock: s(<><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>),
  cal: s(<><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3" /></>),
  link: s(
    <>
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.4l-1.2 1.2" />
      <path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.6l1.2-1.2" />
    </>,
  ),
  note: s(<><path d="M5 4.5h14v15H5z" /><path d="M8.5 9h7M8.5 12.5h7M8.5 16h4" /></>),
  doc: s(<><path d="M6.5 3.5h7l4 4v13h-11z" /><path d="M13.5 3.5v4h4" /></>, { strokeWidth: 1.9 }),
  docSm: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6 3h8l4 4v14H6z" opacity=".95" />
      <path d="M14 3v4h4" fill="none" stroke="#fff" strokeWidth="1.4" />
      <path d="M9 11h6M9 14.5h6M9 18h4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true">
      <path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.3l-4.9-6.4L5.2 21H2.1l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.1h1.7L7.4 4.8H5.6l11.1 14.3z" />
    </svg>
  ),
  verified: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.2 14.5 4.2 17.6 3.8l1.4 2.9 3.1 1.5-.5 3.3 1.7 2.9-2.4 2.4-.3 3.3-3.1.8-2 2.7-3.1-1-3.1 1-2-2.7-3.1-.8-.3-3.3-2.4-2.4 1.7-2.9-.5-3.3 3.1-1.5L9.4 3.8 12 2.2z" />
      <path d="m8.4 12.2 2.4 2.4 4.8-5" stroke="#fff" strokeWidth="1.9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  reply: s(<path d="M20.5 11.5a8 8 0 0 1-8.5 8 8.3 8.3 0 0 1-3.7-.9L3.5 20.5l1.9-4.8a8 8 0 1 1 15.1-4.2z" />),
  repost: s(<><path d="m17 2.5 4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 21.5l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3" /></>),
  heart: s(
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />,
  ),
  bookmark: s(<path d="M6.5 3.5h11v17l-5.5-3.8-5.5 3.8z" />),
  share: s(<><path d="M12 3.5v12M7.5 8 12 3.5 16.5 8M5 13v6.5h14V13" /></>),
  grid: s(
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.6" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.6" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.6" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.6" />
    </>,
    { strokeWidth: 1.7 },
  ),
  box: s(<><path d="M12 3 3.8 7.5v9L12 21l8.2-4.5v-9z" /><path d="M3.8 7.5 12 12l8.2-4.5M12 12v9" /></>, { strokeWidth: 1.7 }),
  compass: s(<><circle cx="12" cy="12" r="8.5" /><path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1z" /></>, { strokeWidth: 1.7 }),
  sun: s(<><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" /></>, { strokeWidth: 1.7 }),
  moon: s(<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" />, { strokeWidth: 1.7 }),
  plus: s(<path d="M12 5v14M5 12h14" />, { strokeWidth: 2 }),
  search: s(<><circle cx="11" cy="11" r="6.5" /><path d="m20 20-3.6-3.6" /></>),
  close: s(<path d="m6 6 12 12M18 6 6 18" />, { strokeWidth: 2 }),
  info: s(<><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5.5M12 7.6v.2" /></>),
  mark: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2.6 20 7.2v9.6L12 21.4 4 16.8V7.2z" stroke="#06231A" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M12 7.6v9M8.6 10.6 12 13l3.4-2.4" stroke="#06231A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};
