import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { ChevronLeftIcon } from './icons';

/** Đầu trang con: liên kết quay lại, tiêu đề và các nút thao tác bên phải. */
export function PageHeader({
  backTo,
  title,
  titleId,
  children,
}: {
  backTo: { to: string; label: string };
  title: string;
  titleId?: string;
  children?: ReactNode;
}) {
  return (
    <header className="flex flex-col gap-3">
      <Link
        to={backTo.to}
        className="inline-flex items-center gap-1 self-start text-sm font-medium"
      >
        <ChevronLeftIcon size={16} />
        {backTo.label}
      </Link>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <h1 id={titleId} className="min-w-0 break-words text-[28px] font-bold leading-tight">
          {title}
        </h1>
        {children && <div className="flex flex-wrap gap-2.5">{children}</div>}
      </div>
    </header>
  );
}
