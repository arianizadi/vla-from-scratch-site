/** A blue gripper closing on the same cube as the opening example. */
export function Mark({ size = 35 }: { size?: number }) {
  return (
    <svg viewBox="0 0 36 36" width={size} height={size} aria-hidden="true">
      <rect width="36" height="36" rx="10" fill="#1954de" />
      <path d="M18 5v6m-8 0h16M10 11v10l3 3m13-13v10l-3 3" fill="none" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.7" />
      <path d="m18 19 4.5 2.5v5L18 29l-4.5-2.5v-5Z" fill="#ff7857" />
      <path d="m18 19 4.5 2.5L18 24l-4.5-2.5Z" fill="#ffc1a2" />
      <path d="M18 24v5l4.5-2.5v-5Z" fill="#fe4a24" />
    </svg>
  );
}
