// Redrawn from the original emblem as pure arcs, so it stays sharp at any size.
const HALF = "M250 138.4A37.2 37.2 0 0 1 287.2 101.2A37.2 37.2 0 0 1 324.4 138.4A37.2 37.2 0 0 0 361.6 175.6A37.2 37.2 0 0 1 398.8 212.8A37.2 37.2 0 0 1 361.6 250M250 138.4A37.2 37.2 0 0 0 287.2 175.6A37.2 37.2 0 0 1 324.4 212.8A37.2 37.2 0 0 1 287.2 250A37.2 37.2 0 0 0 250 287.2A37.2 37.2 0 0 0 287.2 324.4A37.2 37.2 0 0 0 324.4 287.2A37.2 37.2 0 0 1 361.6 250M361.6 250A37.2 37.2 0 0 1 398.8 287.2A37.2 37.2 0 0 1 361.6 324.4A37.2 37.2 0 0 0 324.4 361.6A37.2 37.2 0 0 1 287.2 398.8A37.2 37.2 0 0 1 250 361.6";
const STAR = "M250 212.8A37.2 37.2 0 0 0 287.2 250A37.2 37.2 0 0 0 250 287.2A37.2 37.2 0 0 0 212.8 250A37.2 37.2 0 0 0 250 212.8Z";

export function Emblem({ className }: { className?: string }) {
  return (
    <svg viewBox="92 92 316 316" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="11">
        <path d={HALF} />
        <path d={HALF} transform="rotate(180 250 250)" />
      </g>
      <path d={STAR} fill="currentColor" />
    </svg>
  );
}

export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="212 212 76 76" className={className} aria-hidden="true">
      <path d={STAR} fill="currentColor" />
    </svg>
  );
}
