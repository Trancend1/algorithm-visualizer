import type { RecursionFrame } from '../../types'

let callId = 0

export function* towerOfHanoi(
  n: number,
  source: string,
  dest: string,
  aux: string
): Generator<RecursionFrame> {
  const callStack: { id: number; name: string; params: string; depth: number }[] = []
  const moves: string[] = []

  yield {
    callStack: [
      {
        id: ++callId,
        name: 'hanoi',
        params: `n=${n}, src=${source}, dest=${dest}, aux=${aux}`,
        depth: 0,
      },
    ],
    highlightedCall: callId,
    result: null,
    narration: `Starting Tower of Hanoi with ${n} disks. Move all disks from ${source} to ${dest}.`,
  }

  function* solve(
    disk: number,
    src: string,
    dst: string,
    auxRod: string,
    depth: number
  ): Generator<RecursionFrame> {
    const currentId = ++callId

    callStack.push({
      id: currentId,
      name: 'hanoi',
      params: `n=${disk}, src=${src}, dest=${dst}, aux=${auxRod}`,
      depth,
    })

    if (disk === 1) {
      moves.push(`Move disk 1 from ${src} to ${dst}`)
      yield {
        callStack: [...callStack],
        highlightedCall: currentId,
        result: `Move disk 1 ${src} -> ${dst}`,
        narration: `Base case: moved disk 1 from ${src} to ${dst}.`,
      }
    } else {
      yield {
        callStack: [...callStack],
        highlightedCall: currentId,
        result: null,
        narration: `Move ${disk} disks from ${src} to ${dst} using ${auxRod} as auxiliary.`,
      }

      yield* solve(disk - 1, src, auxRod, dst, depth + 1)

      moves.push(`Move disk ${disk} from ${src} to ${dst}`)
      yield {
        callStack: [...callStack],
        highlightedCall: currentId,
        result: `Move disk ${disk} ${src} -> ${dst}`,
        narration: `Moved disk ${disk} from ${src} to ${dst}.`,
      }

      yield* solve(disk - 1, auxRod, dst, src, depth + 1)
    }

    callStack.pop()
  }

  yield* solve(n, source, dest, aux, 1)

  const minMoves = Math.pow(2, n) - 1
  yield {
    callStack: [],
    highlightedCall: null,
    result: `Solved in ${moves.length} moves!`,
    narration: `Tower of Hanoi complete! Moved ${n} disks from ${source} to ${dest} in ${moves.length} moves (minimum: ${minMoves}).`,
  }
}
