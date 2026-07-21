
import {consolidate} from "@benev/archimedes"
import {Realm} from "./realm.js"

export const makeRenderFn = (renderer: Realm) => consolidate(renderer, {
	render_something: () => () => {
		for (const [, {state}] of renderer.entities.select("state"))
			renderer.$state(state)
	},
})

