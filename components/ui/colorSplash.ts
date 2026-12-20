"use client";

/**
 * Triggers a vibrant paint splash / confetti burst effect.
 * Dynamically imports canvas-confetti only on user interaction so it adds zero bytes to initial load.
 */
export async function triggerColorSplash(
  target?: MouseEvent | React.MouseEvent | HTMLElement | { x: number; y: number } | null
) {
  if (typeof window === "undefined") return;

  const { default: confetti } = await import("canvas-confetti");

  let originX = 0.5;
  let originY = 0.1;

  if (target) {
    if ("clientX" in target && "clientY" in target) {
      originX = Math.min(Math.max(target.clientX / window.innerWidth, 0), 1);
      originY = Math.min(Math.max(target.clientY / window.innerHeight, 0), 1);
    } else if (target instanceof HTMLElement) {
      const rect = target.getBoundingClientRect();
      originX = Math.min(Math.max((rect.left + rect.width / 2) / window.innerWidth, 0), 1);
      originY = Math.min(Math.max((rect.top + rect.height / 2) / window.innerHeight, 0), 1);
    } else if ("x" in target && "y" in target) {
      originX = target.x > 1 ? target.x / window.innerWidth : target.x;
      originY = target.y > 1 ? target.y / window.innerHeight : target.y;
    }
  }

  const splashColors = [
    "#9D224D",
    "#FF2A6D",
    "#00D2FF",
    "#10B981",
    "#FBBF24",
    "#A855F7",
    "#FF7849",
    "#F43F5E",
  ];

  confetti({
    particleCount: 40,
    spread: 80,
    origin: { x: originX, y: originY },
    colors: splashColors,
    startVelocity: 28,
    decay: 0.92,
    gravity: 0.9,
    scalar: 1.05,
    ticks: 150,
    shapes: ["circle", "square"],
    disableForReducedMotion: true,
  });

  setTimeout(() => {
    confetti({
      particleCount: 24,
      spread: 115,
      origin: { x: originX, y: originY },
      colors: splashColors,
      startVelocity: 20,
      decay: 0.94,
      gravity: 1.1,
      scalar: 0.8,
      ticks: 160,
      shapes: ["circle"],
      disableForReducedMotion: true,
    });
  }, 60);
}
