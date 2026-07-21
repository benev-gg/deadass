
import {consolidate} from "@benev/archimedes"
import {Renderer} from "./renderer.js"

export const makeRendFn = (renderer: Renderer) => consolidate(renderer, {
	render_something: () => () => {
		for (const [, {state}] of renderer.entities.select("state"))
			renderer.$state(state)
	},
})

