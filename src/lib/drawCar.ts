// Pure Canvas-2D car drawings shared by the hero overlays, the floating
// scroll car and the showcase turntable. No DOM, no React — just drawing.

type RGB = string; // "201,168,76"

interface CarOpts {
  color: RGB;
  rotation?: number; // wheel spin angle
  scale?: number;
  glow?: number; // 0..1 paint glow
}

/** Detailed supercar side-profile. (cx, baseY) = ground point under car centre. */
export function drawSupercarSide(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  { color, rotation = 0, scale = 1, glow = 0.9 }: CarOpts
) {
  ctx.save();
  ctx.translate(cx, baseY);
  ctx.scale(scale, scale);
  const sx = 0;

  // body silhouette
  ctx.beginPath();
  ctx.moveTo(sx - 220, 0);
  ctx.lineTo(sx - 220, -30);
  ctx.lineTo(sx - 190, -35);
  ctx.bezierCurveTo(sx - 150, -40, sx - 130, -110, sx - 80, -145);
  ctx.bezierCurveTo(sx - 30, -165, sx, -175, sx + 40, -175);
  ctx.bezierCurveTo(sx + 80, -175, sx + 110, -165, sx + 145, -145);
  ctx.bezierCurveTo(sx + 175, -130, sx + 195, -95, sx + 205, -55);
  ctx.lineTo(sx + 215, -35);
  ctx.lineTo(sx + 220, -15);
  ctx.lineTo(sx + 220, 0);
  ctx.closePath();

  const grad = ctx.createLinearGradient(0, -175, 0, 0);
  grad.addColorStop(0, `rgba(${color},${glow})`);
  grad.addColorStop(0.5, `rgba(${color},${glow * 0.6})`);
  grad.addColorStop(1, `rgba(${color},${glow * 0.18})`);
  ctx.fillStyle = grad;
  ctx.shadowBlur = 30;
  ctx.shadowColor = `rgba(${color},0.5)`;
  ctx.fill();
  ctx.shadowBlur = 0;

  // greenhouse glass hint
  ctx.beginPath();
  ctx.moveTo(sx - 60, -150);
  ctx.bezierCurveTo(sx - 20, -165, sx + 30, -165, sx + 90, -150);
  ctx.lineTo(sx + 70, -120);
  ctx.lineTo(sx - 40, -120);
  ctx.closePath();
  ctx.fillStyle = "rgba(180,210,255,0.18)";
  ctx.fill();

  drawWheel(ctx, sx - 130, 0, 38, color, rotation);
  drawWheel(ctx, sx + 120, 0, 38, color, rotation);
  ctx.restore();
}

/** F1 side-profile: low body, open wheels, wings, halo. */
export function drawF1Side(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  { color, rotation = 0, scale = 1, glow = 0.9 }: CarOpts
) {
  ctx.save();
  ctx.translate(cx, baseY);
  ctx.scale(scale, scale);
  const sx = 0;

  // low body
  ctx.beginPath();
  ctx.moveTo(sx - 250, -10);
  ctx.lineTo(sx - 180, -20);
  ctx.bezierCurveTo(sx - 120, -30, sx - 60, -34, sx - 10, -40);
  ctx.bezierCurveTo(sx + 20, -70, sx + 60, -70, sx + 90, -42);
  ctx.bezierCurveTo(sx + 140, -40, sx + 180, -34, sx + 215, -28);
  ctx.lineTo(sx + 215, -10);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, -70, 0, 0);
  grad.addColorStop(0, `rgba(${color},${glow})`);
  grad.addColorStop(1, `rgba(${color},${glow * 0.25})`);
  ctx.fillStyle = grad;
  ctx.shadowBlur = 28;
  ctx.shadowColor = `rgba(${color},0.5)`;
  ctx.fill();
  ctx.shadowBlur = 0;

  // front wing
  ctx.fillStyle = `rgba(${color},0.9)`;
  ctx.fillRect(sx - 250, -8, 60, 6);
  // rear wing + endplates
  ctx.fillRect(sx + 180, -80, 50, 6);
  ctx.fillRect(sx + 180, -80, 5, 50);
  ctx.fillRect(sx + 225, -80, 5, 50);
  // halo
  ctx.beginPath();
  ctx.arc(sx + 20, -52, 32, Math.PI, 0);
  ctx.strokeStyle = `rgba(${color},0.85)`;
  ctx.lineWidth = 5;
  ctx.stroke();

  drawWheel(ctx, sx - 150, 0, 40, color, rotation, true);
  drawWheel(ctx, sx + 140, 0, 42, color, rotation, true);
  ctx.restore();
}

/** Front-on supercar (used at the 90° point of the turntable). */
export function drawSupercarFront(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  { color }: CarOpts
) {
  ctx.save();
  ctx.translate(cx, baseY);
  const w = 120;
  // body
  ctx.beginPath();
  ctx.moveTo(-w, 0);
  ctx.lineTo(-w + 14, -70);
  ctx.lineTo(w - 14, -70);
  ctx.lineTo(w, 0);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, -70, 0, 0);
  grad.addColorStop(0, `rgba(${color},0.85)`);
  grad.addColorStop(1, `rgba(${color},0.2)`);
  ctx.fillStyle = grad;
  ctx.fill();
  // hood trapezoid
  ctx.beginPath();
  ctx.moveTo(-w + 30, -70);
  ctx.lineTo(-w + 50, -110);
  ctx.lineTo(w - 50, -110);
  ctx.lineTo(w - 30, -70);
  ctx.closePath();
  ctx.fillStyle = `rgba(${color},0.4)`;
  ctx.fill();
  // headlights with glow
  ctx.shadowBlur = 30;
  ctx.shadowColor = `rgba(${color},0.8)`;
  [-w + 40, w - 40].forEach((x) => {
    ctx.beginPath();
    ctx.ellipse(x, -45, 16, 9, 0, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${color},0.95)`;
    ctx.fill();
  });
  ctx.shadowBlur = 0;
  // grille
  ctx.fillStyle = "rgba(20,20,24,0.9)";
  ctx.fillRect(-40, -28, 80, 12);
  // fog lights
  [-60, 60].forEach((x) => {
    ctx.beginPath();
    ctx.arc(x, -12, 6, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${color},0.6)`;
    ctx.fill();
  });
  ctx.restore();
}

function drawWheel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: RGB,
  rotation: number,
  open = false
) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = open ? "#0a0a0c" : "#111";
  ctx.fill();
  ctx.strokeStyle = `rgba(${color},0.85)`;
  ctx.lineWidth = 6;
  ctx.stroke();
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + rotation;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * (r - 10), y + Math.sin(a) * (r - 10));
    ctx.strokeStyle = `rgba(${color},0.55)`;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(x, y, 5, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(${color},0.9)`;
  ctx.fill();
}
