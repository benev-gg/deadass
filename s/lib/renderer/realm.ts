
import {signal} from "@e280/strata"
import {EntitiesReadonly} from "@benev/archimedes"
import {GState} from "../game/types.js"
import {GComponents} from "../game/components.js"

export class Realm {
	$state = signal<GState>({phase: "play", hz: 60, ticks: 0})

	constructor(
		public entities: EntitiesReadonly<GComponents>,
		public canvas: HTMLCanvasElement,
	) {}
}

