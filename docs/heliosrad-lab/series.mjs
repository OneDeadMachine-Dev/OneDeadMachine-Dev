// Only the fixed Secondary Capture series created by generate.py is supported.
export function validateManifest(frames) {
  if (!Array.isArray(frames) || frames.length !== 12 ||
      new Set(frames.map(f => f.uid)).size !== frames.length ||
      new Set(frames.map(f => f.sha256)).size !== frames.length ||
      !frames.every((f, i) =>
        f.number === i + 1 && f.file === 'frame-' + String(i + 1).padStart(2, '0') + '.dcm' &&
        /^2\.25\.\d{1,39}$/.test(f.uid) && /^[0-9a-f]{64}$/.test(f.sha256) &&
        f.width === 256 && f.height === 256 &&
        Number.isInteger(f.offset) && f.offset >= 132 && f.offset < 4096)) {
    throw new Error('Invalid series manifest')
  }
  return frames
}

export async function verify(frame, bytes) {
  if (bytes.length !== frame.offset + frame.width * frame.height ||
      String.fromCharCode(...bytes.subarray(128, 132)) !== 'DICM') return null
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))
  const hex = Array.from(digest, n => n.toString(16).padStart(2, '0')).join('')
  return hex === frame.sha256 ? bytes.slice(frame.offset) : null
}

// A transfer stops at the first failure. Retry skips every previously verified object.
export class Series {
  #busy = false
  #verified = new Map()

  constructor(manifest) {
    this.frames = validateManifest(manifest)
    this.requests = 0
  }

  get count() { return this.#verified.size }
  pixels(number) { return this.#verified.get(number) }

  async transfer(read, progress = () => {}) {
    if (this.#busy) throw new Error('Transfer in progress')
    this.#busy = true
    try {
      for (const frame of this.frames) {
        if (this.#verified.has(frame.number)) continue
        this.requests++
        let bytes
        try {
          bytes = await read(frame)
        } catch {
          return 'interrupted'
        }
        const pixels = await verify(frame, bytes)
        if (!pixels) return 'rejected'
        this.#verified.set(frame.number, pixels)
        progress(frame.number)
      }
      return 'complete'
    } finally {
      this.#busy = false
    }
  }
}
