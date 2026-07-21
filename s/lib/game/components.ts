
import {XyArray} from "@benev/math"

export type GComponents = {
	state: {
		phase: "play" | "game_over"
		clock: number
	}
	position: XyArray
	velocity: XyArray
	physical: true
	radius: number
	speed: number
	player: true
	deadly: true
	seeking: true
}

