const margin = 8
const minimumWidth = 192
const frameChrome = 54 // title bar, resize handle and borders
const aspect = 16 / 9

function availableWidth(viewportWidth, viewportHeight) {
  return Math.max(
    1,
    Math.min(
      viewportWidth - margin,
      (viewportHeight - margin - frameChrome) * aspect
    )
  )
}

export function fitFloatingVideo(layout, viewport) {
  const maxWidth = availableWidth(
    viewport.width - margin,
    viewport.height - margin
  )
  const width = Math.min(maxWidth, Math.max(minimumWidth, layout.width))
  return {
    x: Math.max(margin, Math.min(layout.x, viewport.width - margin - width)),
    y: Math.max(
      margin,
      Math.min(layout.y, viewport.height - margin - width / aspect - frameChrome)
    ),
    width,
  }
}

export function resizeFloatingVideo(layout, delta, viewport) {
  const maxWidth = availableWidth(
    viewport.width - layout.x,
    viewport.height - layout.y
  )
  return fitFloatingVideo(
    { ...layout, width: Math.min(layout.width + delta, maxWidth) },
    viewport
  )
}
