const fill = (active?: boolean) => (active ? "var(--tint)" : "var(--label-secondary)");

export function IconHome({ active }: { active?: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
      <path
        fill={fill(active)}
        d="M10.8 3.65c.45-.34 1.05-.34 1.5 0l6.75 5.1c.34.26.54.66.54 1.1V19a1.75 1.75 0 0 1-1.75 1.75h-3.5a.75.75 0 0 1-.75-.75V15a1.25 1.25 0 0 0-1.25-1.25h-1.5A1.25 1.25 0 0 0 9 15v5a.75.75 0 0 1-.75.75h-3.5A1.75 1.75 0 0 1 3 19V9.85c0-.44.2-.84.54-1.1l6.75-5.1Z"
      />
    </svg>
  );
}

export function IconBook({ active }: { active?: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
      <path
        fill={fill(active)}
        d="M5.25 4.5A2.25 2.25 0 0 1 7.5 2.25h11.25A1.5 1.5 0 0 1 20.25 3.75v15A2.25 2.25 0 0 1 18 21H7.5A2.25 2.25 0 0 1 5.25 18.75V4.5Zm3-1.5a.75.75 0 0 0-.75.75v15c0 .414.336.75.75.75H18V3.75H8.25Z"
      />
    </svg>
  );
}

export function IconNews({ active }: { active?: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
      <path
        fill={fill(active)}
        d="M6 4.5A2.25 2.25 0 0 1 8.25 2.25h9A2.75 2.75 0 0 1 20 5v13.5a.75.75 0 0 1-.75.75h-12A2.25 2.25 0 0 1 5.25 17V4.5ZM8.25 3.75A.75.75 0 0 0 7.5 4.5V17c0 .414.336.75.75.75h10.5V5a1.25 1.25 0 0 0-1.25-1.25h-9ZM7.5 8.25h9v1.5h-9v-1.5Zm0 3.75h9v1.5h-9v-1.5Zm0 3.75h6v1.5h-6v-1.5Z"
      />
    </svg>
  );
}

export function IconResources({ active }: { active?: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
      <path
        fill={fill(active)}
        d="M4.5 6.75A2.25 2.25 0 0 1 6.75 4.5h10.5A2.25 2.25 0 0 1 19.5 6.75v10.5A2.25 2.25 0 0 1 17.25 19.5H6.75A2.25 2.25 0 0 1 4.5 17.25V6.75Zm2.25-.75a.75.75 0 0 0-.75.75v10.5c0 .414.336.75.75.75h10.5a.75.75 0 0 0 .75-.75V6.75a.75.75 0 0 0-.75-.75H6.75Zm2.25 3h7.5v1.5h-7.5V9Zm0 3h7.5v1.5h-7.5v-1.5Z"
      />
    </svg>
  );
}

export function IconProfile({ active }: { active?: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
      <path
        fill={fill(active)}
        d="M12 2.25a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm-6 16.5a6 6 0 1 1 12 0 .75.75 0 0 1-.75.75H6.75a.75.75 0 0 1-.75-.75Z"
      />
    </svg>
  );
}