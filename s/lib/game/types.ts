
export type GState = (
	| {phase: "play", start: number}
	| {phase: "game_over", clocktime: number}
)

