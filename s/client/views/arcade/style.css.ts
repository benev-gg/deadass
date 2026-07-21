
import {css} from "lit"
export default css`@layer app {

:host, canvas {
	position: absolute;
	inset: 0;
	display: block;
	background: #200;
	width: 100%;
	height: 100%;
}

.clock {
	position: absolute;
	bottom: 0;
	right: 0;
	left: 0;
	padding: 0.5em;
	text-align: center;

	font-size: 2em;
	font-family: monospace;

	display: flex;
	justify-content: center;
	align-items: baseline;

	small {
		opacity: 0.5;
		font-size: 0.6em;
	}
}

}`

