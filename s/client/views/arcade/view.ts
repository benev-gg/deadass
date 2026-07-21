
import {html} from "lit"
import {signal} from "@e280/strata"
import {shadowElement, useCss, useMount, useMounted, useOnce} from "@e280/sly"

import {Clock} from "./sub/clock.js"
import styleCss from "./style.css.js"
import {themeCss} from "../../utils/theme.js"
import {rafloop} from "../../utils/rafloop.js"
import {makeRendFn} from "../../renderer/rend.js"
import {makeGame} from "../../../lib/game/game.js"
import {Renderer} from "../../renderer/renderer.js"
import {resizeObserver} from "../../utils/resize-observer.js"

export const ArcadeView = shadowElement(() => {
	useCss(themeCss, styleCss)
	const $resolution = signal(1)

	const game = useOnce(() => makeGame(60))
	useMount(() => game.start())

	const {canvas, renderer} = useMounted(() => {
		const canvas = document.createElement("canvas")
		const stopResizing = resizeObserver(canvas, rect => {
			canvas.width = rect.width * $resolution()
			canvas.height = rect.height * $resolution()
		})
		const renderer = new Renderer(game.entities.readonly, canvas)
		const rend = makeRendFn(renderer)
		const stopRendering = rafloop(rend)
		return [{canvas, renderer}, () => {
			stopResizing()
			stopRendering()
		}]
	})

	return html`
		${canvas}
		${Clock(renderer.$state)}
	`
})

