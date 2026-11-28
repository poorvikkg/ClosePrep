"use client";

import { useEffect, useRef } from "react";

interface AnimatedDotsProps {
  className?: string;
}

export function AnimatedDots({ className = "" }: AnimatedDotsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let isVisible = true;
    let width = 0;
    let height = 0;

    const updateDimensions = () => {
      if (!canvas || !canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      width = canvas.width = rect.width;
      height = canvas.height = rect.height;
    };

    updateDimensions();

    const handleResize = () => {
      updateDimensions();
    };

    window.addEventListener("resize", handleResize, { passive: true });

    // Pause canvas execution when off-screen or tab hidden to ensure 0% idle CPU
    const handleScroll = () => {
      const scrollY = window.scrollY;
      isVisible = scrollY < height + 100 && !document.hidden;
    };

    const handleVisibility = () => {
      isVisible = !document.hidden;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    // Mouse tracking with gentle smoothing
    let targetX = -1000;
    let targetY = -1000;
    let mouseX = -1000;
    let mouseY = -1000;
    let isMouseActive = false;

    const handleMouseMove = (e: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      isMouseActive = true;
    };

    const handleMouseLeave = () => {
      targetX = -1000;
      targetY = -1000;
      isMouseActive = false;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    const spacing = 38; // Clean, uncluttered grid spacing
    let step = 0;

    const render = () => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      step += 0.005;

      // Smooth cursor lerp
      if (isMouseActive) {
        mouseX += (targetX - mouseX) * 0.08;
        mouseY += (targetY - mouseY) * 0.08;
      } else {
        mouseX += (targetX - mouseX) * 0.04;
        mouseY += (targetY - mouseY) * 0.04;
      }

      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);

      // Single-batch render: Batches path draw calls into 2 passes instead of 2000 individual fills
      ctx.beginPath();
      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          const x = i * spacing;
          const y = j * spacing;

          // Wave equation
          const wave = Math.sin(x * 0.015 + step) + Math.cos(y * 0.015 + step * 0.8);
          const r = Math.max(0.6, (wave + 2) * 0.45);

          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, Math.PI * 2);
        }
      }
      ctx.fillStyle = "rgba(4, 67, 46, 0.08)";
      ctx.fill();

      // Proximity pass: Only computed if mouse is within canvas bounds
      if (mouseX > -100 && mouseX < width + 100 && mouseY > -100 && mouseY < height + 100) {
        ctx.beginPath();
        const maxDist = 160;
        const maxDistSq = maxDist * maxDist;

        const startCol = Math.max(0, Math.floor((mouseX - maxDist) / spacing));
        const endCol = Math.min(cols, Math.ceil((mouseX + maxDist) / spacing));
        const startRow = Math.max(0, Math.floor((mouseY - maxDist) / spacing));
        const endRow = Math.min(rows, Math.ceil((mouseY + maxDist) / spacing));

        for (let i = startCol; i <= endCol; i++) {
          for (let j = startRow; j <= endRow; j++) {
            const x = i * spacing;
            const y = j * spacing;
            const dx = x - mouseX;
            const dy = y - mouseY;
            const distSq = dx * dx + dy * dy;

            if (distSq < maxDistSq) {
              const proximity = 1 - Math.sqrt(distSq) / maxDist;
              const r = 1 + proximity * 2.2;
              ctx.moveTo(x + r, y);
              ctx.arc(x, y, r, 0, Math.PI * 2);
            }
          }
        }
        ctx.fillStyle = "rgba(4, 67, 46, 0.35)";
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full mask-radial-gentle will-change-transform ${className}`}
      aria-hidden="true"
    />
  );
}
