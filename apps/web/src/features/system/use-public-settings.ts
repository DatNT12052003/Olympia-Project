import {
  DEFAULT_REACTIONS,
  DEFAULT_UI_THEME,
  MEDIA_RULES,
  type PublicSettings,
  publicSettingsSchema,
} from '@olympia/shared';
import { queryOptions, useQuery } from '@tanstack/react-query';
import { apiGet } from '../../lib/api-client';

/** Giá trị dùng khi chưa tải được cấu hình (mặc định của đặc tả). */
export const FALLBACK_PUBLIC_SETTINGS: PublicSettings = {
  reactions: DEFAULT_REACTIONS,
  mediaMaxBytes: {
    image: MEDIA_RULES.image.maxBytes,
    video: MEDIA_RULES.video.maxBytes,
    audio: MEDIA_RULES.audio.maxBytes,
  },
  theme: DEFAULT_UI_THEME,
};

/** Quay lại tab sau hơn một phút thì tải lại, để trang đang mở nhận theme và reaction mới. */
export const publicSettingsQuery = queryOptions({
  queryKey: ['settings', 'public'],
  queryFn: ({ signal }) => apiGet('/settings/public', { schema: publicSettingsSchema, signal }),
  staleTime: 60_000,
  refetchOnWindowFocus: true,
});

/** Cấu hình hệ thống mà giao diện cần: reaction đang bật, dung lượng media (DL-049). Theme: useTheme. */
export function usePublicSettings(): PublicSettings {
  return useQuery(publicSettingsQuery).data ?? FALLBACK_PUBLIC_SETTINGS;
}
