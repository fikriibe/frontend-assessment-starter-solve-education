"use client";

import { useMemo, useRef } from "react";

export function SearchBar({ onChange }: { onChange: (value: string) => void }) {
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  const debouncedOnChange = useMemo(() => {
    return (value: string) => {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => onChange(value), 300);
    };
  }, [onChange]);

  return (
    <input
      type="text"
      placeholder="Search..."
      onChange={(e) => debouncedOnChange(e.target.value)}
    />
  );
}
