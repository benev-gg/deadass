
import {disposer} from "@e280/stz"
import {signal} from "@e280/strata"
import {EntitiesReadonly} from "@benev/archimedes"

import {Realm} from "./realm.js"
import {makeRenderFn} from "./render.js"
import {GComponents} from "../game/components.js"
import {rafloop} from "../../client/utils/rafloop.js"
import {resizeObserver} from "../../client/utils/resize-observer.js"

export class Renderer {
	render
	realm
	$resolution = signal(1)
	canvas = document.createElement("canvas")
	dispose = disposer()

	constructor(entities: EntitiesReadonly<GComponents>) {
		this.realm = new Realm(entities, this.canvas)

		this.render = makeRenderFn(this.realm)

		this.dispose.schedule(
			resizeObserver(this.canvas, rect => {
				this.canvas.width = rect.width * this.$resolution()
				this.canvas.height = rect.height * this.$resolution()
			})
		)
	}

	start() {
		return rafloop(this.render)
	}
}

