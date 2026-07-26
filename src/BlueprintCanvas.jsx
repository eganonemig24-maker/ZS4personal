import React from "react";

const { useEffect, useRef } = React;

// Hero 蓝图动效：数据粒子沿网格流动 + CAD 十字光标跟随
export default function BlueprintCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return; // 无 2D 上下文的环境（headless/禁用 GPU）跳过动效，不影响页面渲染
    let raf = null;
    let W, H, dpr;
    const GRID = 40;
    const mouse = { x: -999, y: -999 };
    const particles = [];
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const owner = canvas.parentElement;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = () => {
      const horizontal = Math.random() > 0.5;
      const lane = Math.floor(Math.random() * (horizontal ? H / GRID : W / GRID)) * GRID;
      particles.push({
        h: horizontal,
        lane,
        pos: Math.random() * (horizontal ? W : H),
        speed: 0.4 + Math.random() * 1.1,
        len: 30 + Math.random() * 70,
        life: 1,
        decay: 0.0015 + Math.random() * 0.003,
      });
    };

    resize(); // 必须先初始化 W/H，spawn() 依赖它们
    for (let i = 0; i < 34; i++) spawn();

    const draw = () => {
      raf = null;
      if (document.hidden || motionPreference.matches) return;

      ctx.clearRect(0, 0, W, H);

      // 粒子（沿网格线流动的数据段）
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.pos += p.speed;
        p.life -= p.decay;
        const max = p.h ? W : H;
        if (p.life <= 0 || p.pos - p.len > max) {
          particles.splice(i, 1);
          spawn();
          continue;
        }
        const alpha = Math.min(p.life, 0.55);
        const grad = p.h
          ? ctx.createLinearGradient(p.pos - p.len, 0, p.pos, 0)
          : ctx.createLinearGradient(0, p.pos - p.len, 0, p.pos);
        grad.addColorStop(0, "rgba(62,198,240,0)");
        grad.addColorStop(1, `rgba(62,198,240,${alpha})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        if (p.h) {
          ctx.moveTo(p.pos - p.len, p.lane);
          ctx.lineTo(p.pos, p.lane);
        } else {
          ctx.moveTo(p.lane, p.pos - p.len);
          ctx.lineTo(p.lane, p.pos);
        }
        ctx.stroke();
        // 头部光点
        ctx.fillStyle = `rgba(62,198,240,${Math.min(p.life, 0.9)})`;
        ctx.beginPath();
        ctx.arc(p.h ? p.pos : p.lane, p.h ? p.lane : p.pos, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // CAD 十字光标 + 坐标读数
      if (mouse.x > 0) {
        ctx.strokeStyle = "rgba(255,122,26,0.4)";
        ctx.lineWidth = 1;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(0, mouse.y);
        ctx.lineTo(W, mouse.y);
        ctx.moveTo(mouse.x, 0);
        ctx.lineTo(mouse.x, H);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.font = '11px "IBM Plex Mono", monospace';
        ctx.fillStyle = "rgba(255,122,26,0.85)";
        const mm = (v) => (v / 3.78).toFixed(1); // px → 近似 mm 趣味换算
        ctx.fillText(`X ${mm(mouse.x)}  Y ${mm(mouse.y)}`, mouse.x + 12, mouse.y - 10);
      }

      raf = requestAnimationFrame(draw);
    };

    const stop = () => {
      if (raf === null) return;
      cancelAnimationFrame(raf);
      raf = null;
    };

    const start = () => {
      if (raf !== null || document.hidden || motionPreference.matches) return;
      raf = requestAnimationFrame(draw);
    };

    const syncAnimation = () => {
      if (document.hidden || motionPreference.matches) stop();
      else start();
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => { mouse.x = -999; mouse.y = -999; };

    resize();
    start();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", syncAnimation);
    motionPreference.addEventListener("change", syncAnimation);
    owner.addEventListener("mousemove", onMove);
    owner.addEventListener("mouseleave", onLeave);
    return () => {
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", syncAnimation);
      motionPreference.removeEventListener("change", syncAnimation);
      owner.removeEventListener("mousemove", onMove);
      owner.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" />;
}
