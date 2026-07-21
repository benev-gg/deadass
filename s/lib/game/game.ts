
import {Entities} from "@benev/archimedes"

import {Context} from "./context.js"
import {ticker} from "../tools/ticker.js"
import {GComponents} from "./components.js"
import {makeSimulateFn} from "./simulate.js"

export class Game {
	hz = 60
	entities = new Entities<GComponents>()
	context = new Context(this.hz, this.entities)
	simulate = makeSimulateFn(this.context)
	start = () => ticker(this.hz, this.simulate)

	constructor() {
		this.context.change.create({state: {
			phase: "play",
			hz: this.hz,
			ticks: 0,
		}})
	}
}

