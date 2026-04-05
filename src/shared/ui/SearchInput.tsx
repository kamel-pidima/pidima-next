'use client';

/** Debounced search input with a leading search icon. */

import { useEffect, useRef, useState } from 'react';

import { Search } from 'lucide-react';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  debounceMs?: number;
}

export default function SearchInput({
  value,
  onChange,
  placeholder = 'Search…',
  debounceMs = 300,
}: SearchInputProps) {
  const [local, setLocal] = useState(value);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setLocal(value);
  }, [value]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const next = e.target.value;
    setLocal(next);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => onChange(next), debounceMs);
  }

  return (
    <div className="relative flex items-center">
      <Search
        size={16}
        className="absolute start-3 pointer-events-none opacity-50"
        style={{ color: 'var(--color-body-text)' }}
      />
      <input
        type="search"
        value={local}
        onChange={handleChange}
        placeholder={placeholder}
        className="ps-9 pe-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-card text-body-md w-full focus:outline-none focus:ring-2 focus:ring-primary-400"
        style={{ color: 'var(--color-body-text)' }}
      />
    </div>
  );
}
