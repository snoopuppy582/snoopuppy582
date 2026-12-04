import { recognizer } from "./recognizer.js";

const canvas = document.querySelector("#paper");
const ctx = canvas.getContext("2d");
const answer = document.querySelector("#answer");
const recognizeButton = document.querySelector("#recognize");
const undo = document.querySelector("#undo");
const clear = document.querySelector("#clear");
const width = 640;
const height = 480;
const strokes = [];
let pointer = null;
let startedAt = 0;
let revision = 0;
let pending = false;

document.querySelector("#mode").textContent = recognizer.mode === "demo"
  ? "지금은 더미 모드입니다. 어떤 문양을 그려도 예시 X가 표시됩니다."
  : "그린 문양을 게임의 기준 문양과 비교합니다.";

function refreshButtons() {
  const editing = pointer !== null;
  const empty = strokes.length === 0;
  undo.disabled = clear.disabled = empty || editing;
  recognizeButton.disabled = empty || editing || pending;
}

function invalidate() {
  revision++;
  pending = false;
  answer.textContent = strokes.length ? "판별할 준비가 됐습니다" : "그리기를 기다리는 중";
  refreshButtons();
}

function repaint() {
  ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = ctx.fillStyle = "#302c25";
  ctx.lineWidth = 4;
  ctx.lineCap = ctx.lineJoin = "round";
  for (const { points } of strokes) {
    const [first] = points;
    if (!first) continue;
    ctx.beginPath();
    ctx.arc(first.x, first.y, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(first.x, first.y);
    for (const p of points) ctx.lineTo(p.x, p.y);
    ctx.stroke();
  }
}

function resize() {
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, Math.round(rect.width * dpr));
  canvas.height = Math.max(1, Math.round(rect.height * dpr));
  repaint();
}
new ResizeObserver(resize).observe(canvas);

function addPoint(event) {
  const rect = canvas.getBoundingClientRect();
  const points = strokes.at(-1).points;
  const x = Math.max(0, Math.min(width, (event.clientX - rect.left) * width / rect.width));
  const y = Math.max(0, Math.min(height, (event.clientY - rect.top) * height / rect.height));
  if (points.length && points.at(-1).x === x && points.at(-1).y === y) return;
  points.push({ x, y, t: Math.max(0, event.timeStamp - startedAt) });
}

canvas.addEventListener("pointerdown", event => {
  if (pointer !== null || event.button !== 0 || !event.isPrimary) return;
  event.preventDefault();
  if (!strokes.length) startedAt = event.timeStamp;
  pointer = event.pointerId;
  canvas.setPointerCapture(pointer);
  strokes.push({ id: strokes.length + 1, pointerType: event.pointerType, points: [] });
  addPoint(event);
  invalidate();
  answer.textContent = "그리는 중";
  repaint();
});

canvas.addEventListener("pointermove", event => {
  if (pointer !== event.pointerId) return;
  addPoint(event);
  repaint();
});

function finish(event) {
  if (pointer !== event.pointerId) return;
  if (event.type === "pointerup") addPoint(event);
  else strokes.pop();
  pointer = null;
  if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
  invalidate();
  repaint();
}
for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) canvas.addEventListener(name, finish);

undo.addEventListener("click", () => {
  strokes.pop();
  invalidate();
  repaint();
});
clear.addEventListener("click", () => {
  strokes.length = 0;
  invalidate();
  repaint();
});

recognizeButton.addEventListener("click", async () => {
  if (recognizeButton.disabled) return;
  const current = revision;
  pending = true;
  answer.textContent = "판별 중…";
  refreshButtons();
  try {
    const result = await recognizer.recognize({ canvas: { width, height }, strokes: structuredClone(strokes) });
    if (revision !== current) return;
    if (!result?.label) answer.textContent = "일치하는 문양이 없습니다";
    else answer.textContent = (recognizer.mode === "demo" ? "예시 결과 · " : "판정 결과 · ") + result.label;
  } catch {
    if (revision === current) answer.textContent = "판별하지 못했습니다. 다시 시도해 주세요.";
  } finally {
    if (revision === current) {
      pending = false;
      refreshButtons();
    }
  }
});
