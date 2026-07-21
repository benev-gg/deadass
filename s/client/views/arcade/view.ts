
import {html} from "lit"
import {signal} from "@e280/strata"
import {shadowElement, useCss, useMount, useMounted, useOnce} from "@e280/sly"

import styleCss from "./style.css.js"
import {themeCss} from "../../utils/theme.js"
import {Renderer} from "../../renderer/renderer.js"
import {resizeObserver} from "../../utils/resize-observer.js"
import { makeGame } from "../../../lib/game/game.js"

export const ArcadeView = shadowElement(() => {
	useCss(themeCss, styleCss)
	const $resolution = signal(1)

	const game = useOnce(() => makeGame())

	useMount(() => game.start())

	const {canvas, renderer} = useMounted(() => {
		const canvas = document.createElement("canvas")
		const stopResizing = resizeObserver(canvas, rect => {
			canvas.width = rect.width * $resolution()
			canvas.height = rect.height * $resolution()
		})
		const renderer = new Renderer(canvas, game.entities.readonly)
		return [{canvas, renderer}, stopResizing]
	})

	return html`
		${canvas}
	`
})

