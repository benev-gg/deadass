
import {cycle, nap} from "@e280/stz"
import {Entities} from "@benev/archimedes"

import {Context} from "./context.js"
import {GComponents} from "./components.js"
import {makeSimulateFn} from "./simulate.js"

export function makeGame() {
	const entities = new Entities<GComponents>()
	const context = new Context(entities)
	const simulate = makeSimulateFn(context)

	const start = () => cycle(async() => {
		simulate()
		await nap(context.dt)
	})

	return {entities, context, start}
}

