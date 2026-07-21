
export function interval(ms: number, fn: () => void) {
	const id = setInterval(fn, ms)
	return () => clearInterval(id)
}

