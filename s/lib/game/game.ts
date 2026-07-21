
import {Entities} from "@benev/archimedes"

import {Context} from "./context.js"
import {ticker} from "../tools/ticker.js"
import {GComponents} from "./components.js"
import {makeSimulateFn} from "./simulate.js"

export function makeGame(hz: number) {
	const entities = new Entities<GComponents>()
	const context = new Context(hz, entities)
	const simulate = makeSimulateFn(context)
	const start = () => ticker(hz, simulate)

	context.change.create({state: {phase: "play", hz, ticks: 0}})

	return {entities, context, start}
}

