import { useEffect, useRef } from "react";

type Point = {
  x: number;
  y: number;
  time: number;
};

function MouseTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointsRef = useRef<Point[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;

      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;

      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const handleMouseMove = (event: MouseEvent) => {
      mouseRef.current = {
        x: event.clientX,
        y: event.clientY,
      };

      pointsRef.current.push({
        x: event.clientX,
        y: event.clientY,
        time: Date.now(),
      });

      // Trail ki maximum length
      if (pointsRef.current.length > 80) {
        pointsRef.current.shift();
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      const now = Date.now();

      // Purane points remove
      pointsRef.current = pointsRef.current.filter(
        (point) => now - point.time < 700
      );

      const points = pointsRef.current;

      if (points.length > 1) {
        // Main glowing line
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        // Outer glow
        ctx.beginPath();

        for (let i = 1; i < points.length; i++) {
          const current = points[i];
          const previous = points[i - 1];

          const age = now - current.time;
          const opacity = Math.max(0, 1 - age / 700);

          if (i === 1) {
            ctx.moveTo(previous.x, previous.y);
          }

          ctx.lineTo(current.x, current.y);

          ctx.shadowBlur = 18;
          ctx.shadowColor = `rgba(167, 139, 250, ${opacity})`;
          ctx.strokeStyle = `rgba(167, 139, 250, ${opacity * 0.7})`;
          ctx.lineWidth = 4;
        }

        ctx.stroke();

        // Bright inner line
        ctx.beginPath();

        for (let i = 1; i < points.length; i++) {
          const current = points[i];
          const previous = points[i - 1];

          const age = now - current.time;
          const opacity = Math.max(0, 1 - age / 700);

          if (i === 1) {
            ctx.moveTo(previous.x, previous.y);
          }

          ctx.lineTo(current.x, current.y);

          ctx.shadowBlur = 8;
          ctx.shadowColor = `rgba(217, 70, 239, ${opacity})`;
          ctx.strokeStyle = `rgba(232, 121, 249, ${opacity})`;
          ctx.lineWidth = 1.5;
        }

        ctx.stroke();

        ctx.shadowBlur = 0;
      }

      // Cursor ke paas tiny glowing point
      const { x, y } = mouseRef.current;

      const gradient = ctx.createRadialGradient(
        x,
        y,
        0,
        x,
        y,
        12
      );

      gradient.addColorStop(0, "rgba(255,255,255,0.9)");
      gradient.addColorStop(0.25, "rgba(217,70,239,0.6)");
      gradient.addColorStop(1, "rgba(167,139,250,0)");

      ctx.beginPath();
      ctx.fillStyle = gradient;
      ctx.arc(x, y, 12, 0, Math.PI * 2);
      ctx.fill();

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);

      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[9999]"
    />
  );
}

export default MouseTrail;