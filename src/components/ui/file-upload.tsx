'use client';

import { useRef, useState } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileUploadProps {
  accept?: string;
  onChange: (file: File | null) => void;
  preview?: string;
  className?: string;
  label?: string;
}

export function FileUpload({ accept = 'image/*', onChange, preview, className, label }: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | undefined>(preview);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onChange(file);
      if (file.type.startsWith('image/')) {
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
      }
    }
  };

  const handleClear = () => {
    onChange(null);
    setPreviewUrl(undefined);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className={cn('w-full', className)}>
      {label && <p className="mb-1.5 text-sm font-medium text-foreground">{label}</p>}
      {previewUrl ? (
        <div className="relative inline-block">
          <img src={previewUrl} alt="Preview" className="h-32 w-auto rounded-lg object-cover" />
          <button
            onClick={handleClear}
            className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1 text-white shadow"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex h-32 w-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border bg-muted/50 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
        >
          {accept?.startsWith('image') ? (
            <ImageIcon className="h-8 w-8" />
          ) : (
            <Upload className="h-8 w-8" />
          )}
          <span className="text-sm">클릭하여 파일 업로드</span>
        </button>
      )}
      <input ref={inputRef} type="file" accept={accept} onChange={handleChange} className="hidden" />
    </div>
  );
}
