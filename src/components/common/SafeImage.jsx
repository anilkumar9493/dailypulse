"use client";

import { useState } from "react";
import { CategoryIcon } from "@/components/common/CategoryIcon";

export function SafeImage({
  src,
  alt,
  category,
  label,
  className = "h-full w-full object-cover",
  loading = "lazy",
  compact = false,
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-gradient-to-br from-navy via-[#344960] to-steel p-2 text-center text-mist/90">
        <CategoryIcon
          name={category}
          className={compact ? "h-4 w-4 opacity-85" : "h-7 w-7 opacity-85"}
        />
        {!compact && label && (
          <span className="max-w-full truncate text-[11px] font-medium tracking-wide text-mist/80">
            {label}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
