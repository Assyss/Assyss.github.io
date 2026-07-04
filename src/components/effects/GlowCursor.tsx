import { useGlowCursor } from '@/hooks/useGlowCursor';

export function GlowCursor() {
  const cursorRef = useGlowCursor();

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 transition-opacity duration-300 lg:block"
      style={{
        background:
          'radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, rgba(59, 130, 246, 0.02) 40%, transparent 70%)',
      }}
      aria-hidden="true"
    />
  );
}
