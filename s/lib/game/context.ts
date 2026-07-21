
import {applyDelta, Change, Entities} from "@benev/archimedes"
import {GComponents} from "./components.js"

export class Context {
	readonly hz
	entities
	change

	constructor(hz: number, entities: Entities<GComponents>) {
		this.hz = hz
		this.entities = entities.readonly
		this.change = new Change<GComponents>(delta => applyDelta(entities, delta))
	}
}

