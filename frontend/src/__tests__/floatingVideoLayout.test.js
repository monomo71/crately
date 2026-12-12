import { describe, expect, it } from 'vitest'
import { fitFloatingVideo, resizeFloatingVideo } from '../lib/floatingVideoLayout'

describe('floating video layout', () => {
  const viewport = { width: 900, height: 600 }

  it('keeps moved windows within the visible area', () => {
    expect(fitFloatingVideo({ x: -40, y: 700, width: 320 }, viewport)).toEqual({
      x: 8,
      y: 358,
      width: 320,
    })
  })

  it('keeps the top left fixed when resizing toward the edge', () => {
    const initial = { x: 620, y: 100, width: 240 }
    expect(resizeFloatingVideo(initial, 120, viewport)).toEqual({
      ...initial,
      width: 272,
    })
  })

  it('shrinks an existing layout to fit a smaller viewport', () => {
    const layout = fitFloatingVideo(
      { x: 380, y: 120, width: 480 },
      { width: 320, height: 240 }
    )
    expect(layout.width).toBeLessThan(320)
    expect(layout.x + layout.width).toBeCloseTo(312)
    expect(layout.y).toBeCloseTo(8)
  })
})
