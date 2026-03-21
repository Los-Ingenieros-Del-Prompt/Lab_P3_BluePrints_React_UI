import '@testing-library/jest-dom'

// ── Canvas mock para jsdom ─────────────────────────────────────────────────
// jsdom define getContext() pero retorna null → sobreescribimos siempre
// para que los componentes puedan llamar a ctx.clearRect, ctx.arc, etc.
HTMLCanvasElement.prototype.getContext = () => {
    const noop = () => {}
    return {
      canvas: {},
      fillStyle: '',
      strokeStyle: '',
      lineWidth: 1,
      font: '',
      textAlign: 'left',
      lineJoin: '',
      fillRect: noop,
      clearRect: noop,
      beginPath: noop,
      moveTo: noop,
      lineTo: noop,
      stroke: noop,
      arc: noop,
      fill: noop,
      strokeRect: noop,
      closePath: noop,
      save: noop,
      restore: noop,
      fillText: noop,
      measureText: () => ({ width: 0 }),
      putImageData: noop,
      createLinearGradient: () => ({ addColorStop: noop }),
      createPattern: () => ({}),
      getImageData: () => ({}),
      getLineDash: () => [],
      setLineDash: noop,
    }
}
