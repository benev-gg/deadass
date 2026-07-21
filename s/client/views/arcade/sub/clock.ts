
import {html} from "lit"
import {light} from "@e280/sly"
import {Signal} from "@e280/strata"
import {GState} from "../../../../lib/game/types.js"

export const Clock = light(($state: Signal<GState>) => {
	const {ticks, hz} = $state()
	const ms = Math.round((ticks / hz) * 1000)

	const minutes = String(Math.floor(ms / 60_000)).padStart(2, "0")
	const seconds = String(Math.floor(ms / 1000) % 60).padStart(2, "0")
	const milliseconds = String(ms % 1000).padStart(3, "0")

	const clockBig = `${minutes}:${seconds}`
	const clockSmall = `.${milliseconds}`
	
	return html`
		<p class=clock inert>
			<span>${clockBig}</span>
			<small>${clockSmall}</small>
		</p>
	`
})

