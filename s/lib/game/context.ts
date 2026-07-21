
import {applyDelta, Change, Entities} from "@benev/archimedes"
import {GComponents} from "./components.js"

export class Context {
	entities
	change
	readonly dt = 1000 / 60

	constructor(entities: Entities<GComponents>) {
		this.entities = entities.readonly
		this.change = new Change<GComponents>(delta => applyDelta(entities, delta))
	}
}

