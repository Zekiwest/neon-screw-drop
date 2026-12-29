export function pointerToCanvasUV(event, canvas) {
  if (!event || !canvas) return null;
  const cx = event.clientX;
  const cy = event.clientY;
  if (!Number.isFinite(cx) || !Number.isFinite(cy)) return null;
  const rect = canvas.getBoundingClientRect();
  if (!rect || !(rect.width > 0) || !(rect.height > 0)) return null;
  return {
    x: (cx - rect.left) / rect.width,
    y: (cy - rect.top) / rect.height
  };
}
