
import {html} from "lit"
import {Signal} from "@e280/strata"
import {shadowElement, useCss} from "@e280/sly"

import {Clock} from "./sub/clock.js"
import styleCss from "./style.css.js"
import {themeCss} from "../../utils/theme.js"
import {Session} from "../../parts/session.js"

export const mkArcadeView = ($session: Signal<Session>) => shadowElement(() => {
	useCss(themeCss, styleCss)

	const reset = () => {
		$session().dispose()
		$session(new Session())
	}

	const {canvas, realm} = $session().renderer

	return html`
		${canvas}
		<button @click=${reset}>reset</button>
		${Clock(realm.$state)}
	`
})

