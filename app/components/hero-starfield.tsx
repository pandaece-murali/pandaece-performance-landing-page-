"use client";

import { useEffect, useRef } from "react";

type Star = {
  angle: number;
  radius: number;
  phase: number;
  twinkleSpeed: number;
};

const DESKTOP_STAR_COUNT = 150;
const MOBILE_STAR_COUNT = 64;

export default function HeroStarfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) {
      console.error("Canvas 2D context is unavailable for the hero starfield.");
      return;
    }

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const mobileViewport = window.matchMedia("(max-width: 700px)");
    let width = 0;
    let height = 0;
    let maxRadius = 1;
    let stars: Star[] = [];
    let frameId: number | null = null;
    let previousFrameTime = 0;
    let isVisible = true;

    const createStars = () => {
      const count = mobileViewport.matches
        ? MOBILE_STAR_COUNT
        : DESKTOP_STAR_COUNT;
      stars = Array.from({ length: count }, () => ({
        angle: Math.random() * Math.PI * 2,
        radius: Math.sqrt(Math.random()) * maxRadius,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.7 + Math.random() * 1.8,
      }));
    };

    const draw = (time: number, animated: boolean) => {
      if (!width || !height) return;

      const centerX = width / 2;
      const centerY = height / 2;
      context.clearRect(0, 0, width, height);

      stars.forEach((star) => {
        const depth = Math.min(star.radius / maxRadius, 1);
        const cosine = Math.cos(star.angle);
        const sine = Math.sin(star.angle);
        const x = centerX + cosine * star.radius;
        const y = centerY + sine * star.radius;
        const size = 0.45 + depth * 1.15;
        const brightness = 0.14 + depth * 0.68;
        const twinkle = animated
          ? 0.72 +
            0.28 *
              Math.sin((time / 1000) * star.twinkleSpeed + star.phase)
          : 1;

        if (animated && depth > 0.08) {
          const trailLength = 3 + depth * 16;
          context.beginPath();
          context.moveTo(x, y);
          context.lineTo(
            centerX + cosine * Math.max(0, star.radius - trailLength),
            centerY + sine * Math.max(0, star.radius - trailLength),
          );
          context.strokeStyle = "#fff";
          context.globalAlpha = brightness * twinkle * 0.35;
          context.lineWidth = size;
          context.stroke();
        }

        context.beginPath();
        context.arc(x, y, size, 0, Math.PI * 2);
        context.fillStyle = "#fff";
        context.globalAlpha = brightness * twinkle;
        context.fill();
      });

      context.globalAlpha = 1;
    };

    const animate = (time: number) => {
      if (
        motionPreference.matches ||
        !isVisible ||
        document.visibilityState === "hidden"
      ) {
        frameId = null;
        draw(time, false);
        return;
      }

      const deltaSeconds =
        previousFrameTime === 0
          ? 0
          : Math.min((time - previousFrameTime) / 1000, 0.05);
      previousFrameTime = time;

      stars.forEach((star) => {
        const depth = Math.min(star.radius / maxRadius, 1);
        star.radius += (8 + depth * 32) * deltaSeconds;
        if (star.radius >= maxRadius) {
          star.angle = Math.random() * Math.PI * 2;
          star.radius = Math.random() * maxRadius * 0.025;
          star.phase = Math.random() * Math.PI * 2;
        }
      });

      draw(time, true);
      frameId = requestAnimationFrame(animate);
    };

    const syncAnimation = () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      frameId = null;
      previousFrameTime = 0;

      if (
        !motionPreference.matches &&
        isVisible &&
        document.visibilityState !== "hidden"
      ) {
        frameId = requestAnimationFrame(animate);
      } else {
        draw(0, false);
      }
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      maxRadius = Math.max(1, Math.hypot(width, height) / 2);
      createStars();
      syncAnimation();
    };

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      syncAnimation();
    });

    intersectionObserver.observe(canvas);
    window.addEventListener("resize", resize);
    mobileViewport.addEventListener("change", resize);
    motionPreference.addEventListener("change", syncAnimation);
    document.addEventListener("visibilitychange", syncAnimation);
    resize();

    return () => {
      intersectionObserver.disconnect();
      window.removeEventListener("resize", resize);
      mobileViewport.removeEventListener("change", resize);
      motionPreference.removeEventListener("change", syncAnimation);
      document.removeEventListener("visibilitychange", syncAnimation);
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, []);

  return <canvas aria-hidden="true" className="hero__starfield" ref={canvasRef} />;
}