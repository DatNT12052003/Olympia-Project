import type { UiTheme } from '@olympia/shared';
import { memo, useEffect, useRef, useState } from 'react';
import { Alert } from '../../components/Alert';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Card';
import { errorMessage } from '../../lib/api-client';
import { useUpdateSystemSettings } from '../admin/admin-api';
import { THEME_LIST, THEMES, type ThemeDefinition } from './themes';
import { previewTheme } from './use-theme';

/** Chuyển thành `true` khi phần tử sắp vào màn hình, sau đó giữ nguyên. */
function useSeen() {
  const ref = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setSeen(true);
        observer.disconnect();
      },
      { rootMargin: '200px' },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, seen] as const;
}

/**
 * Hình thu nhỏ của màn thi trong theme: vẽ nền ở cỡ thật rồi thu còn một nửa. Mỗi cảnh có hàng trăm hình
 * nên chỉ vẽ khi cuộn tới, đứng yên và `memo`; bấm chọn thì cả trang chạy thử theme đó.
 */
const ThemeSample = memo(function ThemeSample({ theme }: { theme: ThemeDefinition }) {
  const { stage, panel, accent, brand } = theme.colors;
  const [ref, seen] = useSeen();
  const Backdrop = theme.decor?.Backdrop;
  return (
    <span
      ref={ref}
      aria-hidden="true"
      className="relative isolate flex h-36 flex-col gap-2 overflow-hidden rounded-xl p-3"
      style={{ background: stage }}
    >
      {seen && Backdrop && (
        <span className="absolute top-0 left-0 -z-10 block size-[200%] origin-top-left scale-50 [&_*]:animate-none!">
          <Backdrop variant="full" openSky />
        </span>
      )}
      <span className="text-sm font-extrabold text-white">
        Olympia <span style={{ color: accent }}>Online</span>
      </span>
      <span className="flex gap-2">
        <span className="h-7 flex-1 rounded-md" style={{ background: panel }} />
        <span className="h-7 flex-1 rounded-md" style={{ background: panel }} />
      </span>
      <span className="flex gap-2">
        <span className="h-5 w-14 rounded-md" style={{ background: accent }} />
        <span className="h-5 w-14 rounded-md" style={{ background: brand }} />
      </span>
    </span>
  );
});

/** Chọn theme cho toàn hệ thống (DL-061): bấm để xem thử trên máy mình, bấm Áp dụng để lưu. */
export function ThemePicker({ current }: { current: UiTheme }) {
  const update = useUpdateSystemSettings();
  const [picked, setPicked] = useState<UiTheme | null>(null);
  const [applied, setApplied] = useState<UiTheme | null>(null);
  const selected = picked ?? current;
  const changed = selected !== current;

  // Rời trang mà chưa áp dụng thì trở về theme đang dùng.
  useEffect(() => () => previewTheme(null), []);

  function pick(theme: UiTheme | null) {
    setPicked(theme);
    setApplied(null);
    update.reset();
    previewTheme(theme);
  }

  function apply() {
    update.mutate(
      { theme: selected },
      {
        onSuccess: () => {
          setApplied(selected);
          setPicked(null);
          previewTheme(null);
        },
      },
    );
  }

  return (
    <section
      aria-labelledby="theme-h"
      className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5"
    >
      <div>
        <h2 id="theme-h" className="text-lg font-bold">
          Theme giao diện
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Đổi màu và trang trí cho mọi trang, kể cả phòng thi và khách chưa đăng nhập.
        </p>
      </div>
      <div
        role="radiogroup"
        aria-labelledby="theme-h"
        className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4"
      >
        {THEME_LIST.map((theme) => {
          const checked = theme.id === selected;
          return (
            <label
              key={theme.id}
              className={`flex cursor-pointer flex-col gap-3 rounded-2xl p-3 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-600 ${
                checked
                  ? 'bg-brand-50 ring-2 ring-brand-600'
                  : 'ring-1 ring-slate-300 hover:bg-slate-50'
              }`}
            >
              <ThemeSample theme={theme} />
              <span className="flex items-start gap-2.5">
                <input
                  type="radio"
                  name="theme"
                  aria-label={theme.label}
                  aria-describedby={`theme-${theme.id}`}
                  checked={checked}
                  disabled={update.isPending}
                  onChange={() => pick(theme.id)}
                  className="mt-0.5 size-5 shrink-0 accent-brand-600"
                />
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="flex min-h-[26px] flex-wrap items-center justify-between gap-x-2">
                    <span className="font-semibold">{theme.label}</span>
                    {theme.id === current && <Badge tone="green">Đang dùng</Badge>}
                  </span>
                  <span id={`theme-${theme.id}`} className="text-[13px] text-slate-600">
                    {theme.description}
                  </span>
                </span>
              </span>
            </label>
          );
        })}
      </div>
      {applied && (
        <Alert tone="success">Đã áp dụng theme {THEMES[applied].label} cho toàn bộ web.</Alert>
      )}
      {update.isError && <Alert tone="error">{errorMessage(update.error)}</Alert>}
      <div className="flex flex-wrap items-center justify-end gap-3">
        <p aria-live="polite" className="mr-auto text-sm text-slate-600">
          {changed && `Đang xem thử ${THEMES[selected].label}. Chỉ máy của bạn thấy.`}
        </p>
        {changed && (
          <Button variant="secondary" disabled={update.isPending} onClick={() => pick(null)}>
            Thôi xem thử
          </Button>
        )}
        <Button disabled={!changed} loading={update.isPending} onClick={apply}>
          Áp dụng cho toàn bộ web
        </Button>
      </div>
    </section>
  );
}
