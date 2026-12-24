import type { MediaView } from '@olympia/shared';
import { type DragEvent, useRef, useState } from 'react';
import { Button } from '../../components/Button';
import { errorMessage } from '../../lib/api-client';
import { usePublicSettings } from '../system/use-public-settings';
import { mediaProblem, uploadMedia } from './qb-api';

/** Dung lượng dễ đọc: KB cho tệp nhỏ, MB cho tệp lớn. */
function toMb(bytes: number): number {
  return Math.round(bytes / (1024 * 1024));
}

function formatSize(bytes: number): string {
  return bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** Chọn, tải lên và gỡ hình ảnh, video hoặc âm thanh của câu hỏi (BR-QB-02). */
export function MediaPicker({
  media,
  onChange,
}: {
  media: MediaView | null;
  onChange: (media: MediaView | null) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const { mediaMaxBytes } = usePublicSettings();

  async function handle(file: File | undefined) {
    if (!file) return;
    setError(null);
    const problem = mediaProblem(file, mediaMaxBytes);
    if (problem) {
      setError(problem);
      return;
    }
    setUploading(true);
    try {
      onChange(await uploadMedia(file));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  function onDrop(event: DragEvent) {
    event.preventDefault();
    setDragging(false);
    void handle(event.dataTransfer.files[0]);
  }

  if (media) {
    return (
      <div className="flex flex-wrap items-start gap-4 rounded-xl border border-slate-200 p-3">
        {media.kind === 'image' && (
          <img
            src={media.url}
            alt="Hình ảnh đính kèm câu hỏi"
            className="max-h-48 rounded-lg object-contain"
          />
        )}
        {media.kind === 'video' && (
          <video src={media.url} controls className="max-h-48 rounded-lg">
            <track kind="captions" />
          </video>
        )}
        {media.kind === 'audio' && <audio src={media.url} controls />}
        <div className="flex flex-col gap-2 text-sm text-slate-600">
          <span>{formatSize(media.sizeBytes)}</span>
          <Button variant="secondary" size="sm" onClick={() => onChange(null)}>
            Gỡ media
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`flex flex-wrap items-center gap-4 rounded-xl border-2 border-dashed p-4 ${
          dragging ? 'border-brand-600 bg-brand-50' : 'border-slate-300'
        }`}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#475569"
          strokeWidth="1.75"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="9" cy="9" r="2" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
        <span className="flex-[1_1_240px] text-sm text-slate-600">
          {uploading
            ? 'Đang tải tệp lên…'
            : `Kéo thả hình ảnh, video hoặc âm thanh vào đây. Ảnh ≤ ${toMb(mediaMaxBytes.image)} MB (JPG, PNG, WEBP), video ≤ ${toMb(mediaMaxBytes.video)} MB (MP4), âm thanh ≤ ${toMb(mediaMaxBytes.audio)} MB (MP3).`}
        </span>
        <Button
          variant="secondary"
          size="sm"
          loading={uploading}
          loadingText="Đang tải…"
          onClick={() => inputRef.current?.click()}
        >
          Chọn tệp
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,video/mp4,audio/mpeg"
          className="sr-only"
          aria-label="Chọn tệp media"
          onChange={(event) => void handle(event.target.files?.[0])}
        />
      </div>
      {error && (
        <p role="alert" className="text-[13px] text-orange-800">
          {error}
        </p>
      )}
    </div>
  );
}
