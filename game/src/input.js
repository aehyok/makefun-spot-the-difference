// Pointer hits on either wick, and the hunt keys.

export function bindLanternPointer(canvas, onPoint) {
  canvas.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    onPoint(nx, ny, rect.width, rect.height);
  });
}

export function bindHuntKeys(onKey) {
  document.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    const key = event.key.toLowerCase();
    if (key === 'h' || key === 'm' || key === 'r' || event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
      if ((event.key === 'Enter' || event.key === ' ') && event.target instanceof HTMLButtonElement) return;
      event.preventDefault();
      onKey(event.key === 'Escape' ? 'escape' : event.key === ' ' ? ' ' : key);
    }
  });
}
