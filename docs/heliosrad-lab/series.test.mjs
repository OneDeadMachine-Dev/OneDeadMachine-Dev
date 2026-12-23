import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { Series, verify } from './series.mjs'

const file = name => new URL('./fixtures/' + name, import.meta.url)
const frames = JSON.parse(await readFile(file('manifest.json'), 'utf8'))
const load = async frame => new Uint8Array(await readFile(file(frame.file)))

test('all 12 fixtures match the expected file and pixel layout', async () => {
  const series = new Series(frames)
  assert.equal(await series.transfer(load), 'complete')
  assert.equal(series.count, 12)
  for (const frame of frames) assert.equal(series.pixels(frame.number).length, 256 * 256)
  assert.equal(await series.transfer(load), 'complete')
  assert.equal(series.requests, 12)
})

for (const fault of ['interrupted', 'rejected']) {
  test(fault + ' on frame 5 preserves verified frames and resumes at 5', async () => {
    const series = new Series(frames)
    const result = await series.transfer(async frame => {
      if (frame.number !== 5) return load(frame)
      if (fault === 'interrupted') throw new Error('Lost connection')
      const bytes = await load(frame)
      bytes[bytes.length - 1] ^= 1
      return bytes
    })
    assert.equal(result, fault)
    assert.equal(series.count, 4)
    assert.equal(series.pixels(5), undefined)
    const first = series.pixels(1)
    const retried = []
    assert.equal(await series.transfer(frame => {
      retried.push(frame.number)
      return load(frame)
    }), 'complete')
    assert.deepEqual(retried, [5, 6, 7, 8, 9, 10, 11, 12])
    assert.equal(series.pixels(1), first)
    assert.equal(series.requests, 13)
  })
}

test('reject swapped, truncated and extended files and damaged headers', async () => {
  const first = await load(frames[0])
  assert.equal(await verify(frames[1], first), null)
  assert.equal(await verify(frames[0], first.slice(0, -1)), null)
  assert.equal(await verify(frames[0], new Uint8Array([...first, 0])), null)
  first[128] = 0
  assert.equal(await verify(frames[0], first), null)
})

test('reject duplicate identifiers, out-of-order rows and non-fixture paths', () => {
  for (const patch of [{uid: frames[1].uid}, {number: 4}, {file: '../other.dcm'}, {width: 0}]) {
    assert.throws(() => new Series([{...frames[0], ...patch}, ...frames.slice(1)]))
  }
  assert.throws(() => new Series(frames.slice(1)))
})

test('overlapping retries cannot start a second transfer', async () => {
  const series = new Series(frames)
  const first = series.transfer(load)
  await assert.rejects(series.transfer(load), /in progress/)
  await first
  assert.equal(series.requests, 12)
})
