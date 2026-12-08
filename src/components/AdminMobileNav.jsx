import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import logo from '../assets/cry808_logo.png';

// Phones and tablets (below lg): every admin page's fixed 264px sidebar
// (`aside.admin-side`) becomes a slide-out drawer. This adds the top bar with
// the menu button plus the backdrop, and toggles `admin-nav-open` on <body>;
// index.css does the sliding. Desktop is unchanged.
const TITLES = [
  ['/admin/finance/transactions', 'Transactions'],
  ['/admin/finance/sources', 'Revenue Sources'],
  ['/admin/finance', 'Finance'],
  ['/admin/articles/create', 'New Article'],
  ['/admin/articles/edit', 'Edit Article'],
  ['/admin/articles', 'Articles'],
  ['/admin/artists/create', 'New Artist'],
  ['/admin/artists/edit', 'Edit Artist'],
  ['/admin/artists', 'Artists'],
  ['/admin/submissions', 'Submissions'],
  ['/admin/settings', 'Ad Settings'],
  ['/admin/newsletter', 'Newsletter'],
  ['/admin/dashboard', 'Dashboard'],
];

export default function AdminMobileNav() {
  const { pathname } = useLocation();
  // Remember the page the drawer was opened on: following a link in it (a new
  // pathname) closes it without an extra effect.
  const [openOn, setOpenOn] = useState(null);
  const open = openOn === pathname;
  const setOpen = (next) => setOpenOn((prev) => ((typeof next === 'function' ? next(prev === pathname) : next) ? pathname : null));
  const enabled = pathname.startsWith('/admin') && !pathname.startsWith('/admin/login');

  useEffect(() => {
    const body = document.body.classList;
    body.toggle('admin-mobilebar', enabled);
    body.toggle('admin-nav-open', enabled && open);
    return () => { body.remove('admin-mobilebar'); body.remove('admin-nav-open'); };
  }, [enabled, open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpenOn(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Rotating to landscape / widening past lg shows the normal sidebar again.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => { if (mq.matches) setOpenOn(null); };
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  if (!enabled) return null;
  const title = (TITLES.find(([p]) => pathname.startsWith(p)) || [null, 'Admin'])[1];

  return (
    <>
      <div className="admin-mobilebar-top fixed inset-x-0 top-0 z-[47] flex h-14 items-center gap-3 border-b border-white/[0.07] bg-[#0b1019]/95 px-3 text-white backdrop-blur-xl lg:hidden">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.05] text-slate-200 transition hover:bg-white/[0.09]"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        <img src={logo} alt="" className="h-7 w-7 object-contain" />
        <div className="min-w-0">
          <div className="text-[11px] font-semibold uppercase tracking-[.16em] text-slate-500">Cry808</div>
          <div className="-mt-0.5 truncate text-sm font-semibold text-white">{title}</div>
        </div>
      </div>
      <div
        onClick={() => setOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-[46] bg-black/60 backdrop-blur-[2px] transition-opacity duration-200 lg:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      />
    </>
  );
}
