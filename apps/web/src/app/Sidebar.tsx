import { type CurrentUser, SystemPermission } from '@olympia/shared';
import type { ComponentType, ReactNode } from 'react';
import { NavLink } from 'react-router';
import {
  BookIcon,
  BuildingIcon,
  CheckCircleIcon,
  ClockIcon,
  FlagIcon,
  HomeIcon,
  ListIcon,
  MonitorIcon,
  SettingsIcon,
  UsersIcon,
} from '../components/icons';
import { useOrganizations, useReports } from '../features/admin/admin-api';
import { isAdminOnly, userHasPermission } from '../features/auth/use-auth';
import { useReviewQueue } from '../features/question-bank/qb-api';
import { ThemeMenuArt } from '../features/theme/ThemeDecor';

function NavItem({
  to,
  end = false,
  icon: Icon,
  count = 0,
  countLabel = '',
  children,
}: {
  to: string;
  end?: boolean;
  icon: ComponentType<{ size?: number; className?: string }>;
  count?: number;
  countLabel?: string;
  children: ReactNode;
}) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex min-h-11 items-center gap-3 rounded-lg px-3 text-[15px] no-underline hover:no-underline ${
          isActive
            ? 'bg-stage-800 font-semibold text-white hover:text-white'
            : 'font-medium text-stage-200 hover:bg-white/5 hover:text-white'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <Icon size={20} className={`shrink-0 ${isActive ? 'text-accent-400' : ''}`} />
          <span className="flex-1">{children}</span>
          {count > 0 && (
            <span
              aria-label={`${count} ${countLabel}`}
              className="flex h-6 min-w-6 items-center justify-center rounded-full bg-accent-400 px-1.5 text-xs font-extrabold text-stage-900"
            >
              {count}
            </span>
          )}
        </>
      )}
    </NavLink>
  );
}

function HostItems({ user }: { user: CurrentUser }) {
  return (
    <div className="flex flex-col gap-1">
      <NavItem to="/" end icon={HomeIcon}>
        Trang chủ
      </NavItem>
      {userHasPermission(user, SystemPermission.CreateRooms) && (
        <>
          <NavItem to="/phong-thi" icon={MonitorIcon}>
            Phòng thi
          </NavItem>
          <NavItem to="/ngan-hang" icon={BookIcon}>
            Ngân hàng câu hỏi
          </NavItem>
          <NavItem to="/kich-ban" icon={ListIcon}>
            Kịch bản
          </NavItem>
        </>
      )}
      <NavItem to="/lich-su" icon={ClockIcon}>
        Lịch sử trận
      </NavItem>
    </div>
  );
}

/** Các mục quản trị (màn UserManagement); Nhật ký và Cấu hình chỉ dành cho Super Admin. */
function AdminItems({ user }: { user: CurrentUser }) {
  const isSuperAdmin = user.systemRole === 'super_admin';
  const organizations = useOrganizations();
  const pendingReviews = useReviewQueue().data?.length ?? 0;
  const openReports = useReports('open').data?.openCount ?? 0;
  const names = organizations.data?.map((org) => org.name) ?? [];
  const scope = isSuperAdmin
    ? 'Toàn hệ thống'
    : names.length > 0
      ? names.join(', ')
      : 'Tổ chức được gán';

  return (
    <div className="flex flex-col gap-1">
      <p className="px-3 pb-1 text-xs text-stage-200">Quản trị · {scope}</p>
      <NavItem to="/quan-tri" end icon={UsersIcon}>
        Người dùng
      </NavItem>
      <NavItem to="/quan-tri/to-chuc" icon={BuildingIcon}>
        Tổ chức
      </NavItem>
      <NavItem
        to="/quan-tri/duyet-noi-dung"
        icon={CheckCircleIcon}
        count={pendingReviews}
        countLabel="bộ chờ duyệt"
      >
        Duyệt nội dung
      </NavItem>
      <NavItem
        to="/quan-tri/bao-cao"
        icon={FlagIcon}
        count={openReports}
        countLabel="báo cáo chờ xử lý"
      >
        Báo cáo vi phạm
      </NavItem>
      <NavItem to="/quan-tri/phong" icon={MonitorIcon}>
        Phòng đang hoạt động
      </NavItem>
      {isSuperAdmin && (
        <>
          <NavItem to="/quan-tri/nhat-ky" icon={ClockIcon}>
            Nhật ký quản trị
          </NavItem>
          <NavItem to="/quan-tri/cau-hinh" icon={SettingsIcon}>
            Cấu hình hệ thống
          </NavItem>
        </>
      )}
    </div>
  );
}

/**
 * Menu bên trái, nằm dưới header (DL-060). Host thấy mục tổ chức thi, Super Admin chỉ thấy mục
 * quản trị, Manager thấy cả hai nhóm. 65px: chiều cao header kể cả viền. Dưới `lg` thì ẩn cho tới khi bấm nút Menu ở header.
 */
export function Sidebar({
  id,
  user,
  open,
}: {
  id: string;
  user: CurrentUser | null;
  open: boolean;
}) {
  return (
    <nav
      id={id}
      aria-label="Điều hướng chính"
      className={`${open ? 'flex' : 'hidden'} flex-col gap-5 bg-stage-900 px-4 pt-2 pb-4 text-white lg:sticky lg:top-[65px] lg:border-r lg:border-stage-700 lg:flex lg:h-[calc(100dvh-65px)] lg:w-60 lg:shrink-0 lg:overflow-y-auto lg:py-5`}
    >
      {user && !isAdminOnly(user) && <HostItems user={user} />}
      {user && userHasPermission(user, SystemPermission.ManageUsers) && <AdminItems user={user} />}
      <ThemeMenuArt />
    </nav>
  );
}
