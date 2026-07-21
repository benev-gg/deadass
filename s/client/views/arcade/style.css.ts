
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

p {
	position: absolute;
	bottom: 0;
	right: 0;
	left: 0;
	padding: 0.5em;
	text-align: center;

	font-size: 2em;
	font-family: monospace;
}

}`

