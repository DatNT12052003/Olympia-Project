import type { CurrentUser } from '@olympia/shared';
import { type ReactNode, useId, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { Wordmark } from '../components/Card';
import { CloseIcon, MenuIcon } from '../components/icons';
import { roleLabel } from '../features/auth/role-labels';
import { isAdminOnly, useAuth } from '../features/auth/use-auth';
import { initials } from '../features/rooms/room-format';
import { ThemeBackdrop, ThemeHeaderTrim, ThemeLogoMark } from '../features/theme/ThemeDecor';
import { Sidebar } from './Sidebar';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `inline-flex min-h-11 items-center rounded-lg px-1.5 text-[13px] font-medium whitespace-nowrap sm:px-3 sm:text-sm ${
    isActive
      ? 'bg-stage-800 text-white hover:text-white'
      : 'text-stage-200 hover:bg-white/5 hover:text-white'
  }`;

/** Header duy nhất của ứng dụng: luôn cùng chiều cao, lề và vị trí tên ứng dụng ở mọi trang. */
function Header({ children }: { children: ReactNode }) {
  return (
    <header className="z-20 border-b border-stage-700 bg-stage-900 text-white max-lg:relative lg:sticky lg:top-0">
      <div className="flex h-16 items-center justify-between gap-3 px-4 lg:px-6">
        <Link
          to="/"
          className="relative shrink-0 text-lg font-extrabold hover:no-underline sm:text-xl"
          aria-label="Olympia Online – trang chủ"
        >
          <Wordmark className="" />
          <ThemeLogoMark />
        </Link>
        {children}
      </div>
      <ThemeHeaderTrim />
    </header>
  );
}

/** Màn hẹp không đủ chỗ cho ba liên kết: Đăng ký có trong trang đăng nhập. */
function GuestNav() {
  return (
    <nav aria-label="Tài khoản" className="flex items-center gap-1">
      <NavLink to="/vao-phong" className={(state) => `${linkClass(state)} max-[350px]:hidden`}>
        Vào phòng
      </NavLink>
      <NavLink to="/dang-nhap" className={linkClass}>
        Đăng nhập
      </NavLink>
      <Link
        to="/dang-ky"
        className="inline-flex min-h-11 items-center rounded-lg bg-accent-400 px-3 text-sm font-semibold whitespace-nowrap max-sm:hidden text-stage-900 no-underline hover:bg-accent-500 hover:text-stage-900"
      >
        Đăng ký
      </Link>
    </nav>
  );
}

function AccountNav({ user }: { user: CurrentUser }) {
  return (
    <nav aria-label="Tài khoản" className="flex min-w-0 items-center gap-1">
      {!isAdminOnly(user) && (
        <NavLink to="/vao-phong" className={(state) => `${linkClass(state)} max-sm:hidden`}>
          Vào phòng
        </NavLink>
      )}
      <NavLink
        to="/tai-khoan"
        title="Tài khoản của bạn"
        className={({ isActive }) =>
          `flex min-h-11 min-w-0 items-center gap-2.5 rounded-lg px-2 text-white no-underline hover:bg-white/5 hover:text-white hover:no-underline ${
            isActive ? 'bg-stage-800' : ''
          }`
        }
      >
        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent-400 text-sm font-extrabold text-stage-900"
        >
          {initials(user.displayName)}
        </span>
        <span className="flex min-w-0 flex-col max-sm:sr-only">
          <span className="max-w-56 truncate text-sm font-semibold">{user.displayName}</span>
          <span className="text-xs text-stage-200">{roleLabel(user)}</span>
        </span>
      </NavLink>
    </nav>
  );
}

/**
 * Khung chung của mọi trang trừ màn phòng thi (DL-060): header trên cùng, đã đăng nhập thì có thêm
 * menu bên trái. Đang khôi phục phiên cũng dùng khung này để trang không đổi bố cục giữa chừng.
 *
 * - `bare`: trang tự lo nền, lề và thẻ `main` (đăng nhập, vào phòng, kết quả trận).
 * - `sidebar={false}`: không có menu bên trái (các trang tài khoản chia đôi màn hình).
 */
export function AppLayout({ bare = false, sidebar = true }: { bare?: boolean; sidebar?: boolean }) {
  const { status, user } = useAuth();
  const { pathname } = useLocation();
  const menuId = useId();
  // Nhớ trang đang mở menu: sang trang khác thì menu trên điện thoại tự đóng.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const guest = status === 'anonymous';
  const hasSidebar = sidebar && !guest;

  return (
    <div className="flex min-h-dvh flex-col bg-canvas text-slate-900">
      <Header>
        {guest && <GuestNav />}
        {user && (
          <div className="flex min-w-0 items-center gap-1">
            <AccountNav user={user} />
            {hasSidebar && (
              <button
                type="button"
                aria-expanded={open}
                aria-controls={menuId}
                onClick={() => setOpenAt(open ? null : pathname)}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg px-3 text-[15px] font-semibold text-white hover:bg-white/5 lg:hidden"
              >
                {open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
                Menu
              </button>
            )}
          </div>
        )}
      </Header>
      <div className="flex flex-1 flex-col lg:flex-row">
        {hasSidebar && <Sidebar id={menuId} user={user} open={open} />}
        {bare ? (
          <div className="flex min-w-0 flex-1 flex-col">
            <Outlet />
          </div>
        ) : (
          <main
            className={`relative isolate min-w-0 flex-1 px-4 py-6 sm:py-8 ${guest ? 'lg:px-6' : 'sm:px-10'}`}
          >
            {pathname === '/' ? (
              <ThemeBackdrop variant="canvas" />
            ) : (
              <ThemeBackdrop variant="page" />
            )}
            <Outlet />
          </main>
        )}
      </div>
      {guest && !bare && (
        <footer className="border-t border-slate-200 px-4 py-4 text-sm text-slate-500 lg:px-6">
          © {new Date().getFullYear()} Olympia Online
        </footer>
      )}
    </div>
  );
}
