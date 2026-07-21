
import {disposer} from "@e280/stz"
import {Game} from "../../lib/game/game.js"
import {Renderer} from "../../lib/renderer/renderer.js"

export class Session {
	game = new Game()
	renderer = new Renderer(this.game.entities.readonly)
	dispose = disposer()

	constructor() {
		this.dispose.schedule(this.game.start())
		this.dispose.schedule(this.renderer.start())
		this.dispose.schedule(() => this.renderer.dispose())
	}
}

