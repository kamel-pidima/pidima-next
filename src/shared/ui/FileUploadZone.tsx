'use client';

/** Drag-and-drop file upload zone with click-to-browse and uploading state. */

import { useRef, useState } from 'react';

import { Loader2, Upload } from 'lucide-react';

interface FileUploadZoneProps {
  accept?: string;
  multiple?: boolean;
  onFilesSelected: (files: File[]) => void;
  isUploading?: boolean;
}

export default function FileUploadZone({
  accept,
  multiple = false,
  onFilesSelected,
  isUploading = false,
}: FileUploadZoneProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length) onFilesSelected(files);
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length) onFilesSelected(files);
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
      className={`relative flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed p-10 cursor-pointer transition-colors ${
        isDragOver
          ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20'
          : 'border-primary-400 hover:border-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/10'
      }`}
    >
      <Upload size={28} style={{ color: 'var(--color-primary-600)' }} />
      <p className="text-body-sm text-center" style={{ color: 'var(--color-body-text)' }}>
        Drag & drop files here, or <span className="text-primary-600 underline">browse</span>
      </p>
      {accept && (
        <p className="text-caption opacity-60" style={{ color: 'var(--color-body-text)' }}>
          Accepted: {accept}
        </p>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleChange}
        className="sr-only"
      />

      {isUploading && (
        <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-card/80">
          <Loader2 size={28} className="animate-spin" style={{ color: 'var(--color-primary-600)' }} />
        </div>
      )}
    </div>
  );
}
