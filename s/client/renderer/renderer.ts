
import {signal} from "@e280/strata"
import {EntitiesReadonly} from "@benev/archimedes"
import {GState} from "../../lib/game/types.js"
import {GComponents} from "../../lib/game/components.js"

export class Renderer {
	$state = signal<GState>({
		phase: "play",
		hz: 60,
		ticks: 0,
	})

	constructor(
		public entities: EntitiesReadonly<GComponents>,
		canvas: HTMLCanvasElement,
	) {}
}

