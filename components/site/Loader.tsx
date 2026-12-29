"use client";
import { useCopy } from "@/lib/i18n";
import { Emblem } from "./Logo";

// The emblem is unchanged by a half turn, so repeated half turns loop without a seam.
export function Spinner({ className = "" }: { className?: string }) {
  return <Emblem className={`spin ${className}`} />;
}

// Full-screen loader. CSS also hides it after a few seconds, so a failed 3D scene never blocks the page.
export default function Loader({ done }: { done: boolean }) {
  const { t } = useCopy();
  return (
    <div className="loader" data-done={done} role="status">
      <Spinner />
      <span className="sr-only">{t.nav.loading}</span>
    </div>
  );
}
