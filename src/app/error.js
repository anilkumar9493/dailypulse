"use client";

import { ErrorState } from "@/components/common/ErrorState";

export default function Error({ reset }) {
  return <ErrorState onRetry={reset} />;
}
