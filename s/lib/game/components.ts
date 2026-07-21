
import {XyArray} from "@benev/math"
import {GState} from "./types.js"

export type GComponents = {
	state: GState
	position: XyArray
	velocity: XyArray
	physical: true
	radius: number
	speed: number
	player: true
	deadly: true
	seeking: true
}

