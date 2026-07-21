
import {cycle, nap} from "@e280/stz"

export function ticker(hz: number, fn: () => void) {
	const dt = 1000 / hz
	const maxBacklog = 4
	const start = performance.now()

	let count = 0

	return cycle(async() => {
		const since = performance.now() - start
		const target = Math.floor(since / dt)
		const backlog = Math.min(maxBacklog, target - count)

		for (let i = 0; i < backlog; i++) {
			fn()
			count++
		}

		await nap()
	})
}

