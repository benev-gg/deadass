
import {benevCssText} from "@benev/web/ssg"
import {template, html, socialCard, dataSvgEmoji} from "@e280/scute"

export default template(import.meta.url, async orb => html`
	<!doctype html>
	<html benev>
		<head>
			<meta charset="utf-8"/>
			<meta name="viewport" content="width=device-width,initial-scale=1"/>
			<meta name="darkreader-lock"/>

			<title>deadass</title>
			<link rel="icon" href="${dataSvgEmoji("💀")}"/>
			<script type="module" src="${orb.hashurl("main.bundle.min.js")}"></script>

			<style data-theme>
				@layer benev, vars, x, app;
				@layer app {
					:root {
						color: #aaa;
						background: #000;
					}
				}
				${html.raw(benevCssText)}
				${orb.inject("css/vars.css")}
				${orb.inject("css/x.css")}
				${orb.inject("css/app.css")}
			</style>

			${socialCard({
				title: "deadass",
				description: "a super tiny game",
				themeColor: "#ff4400",
			})}
		</head>
		<body>
			<benev-menu>
				<p>this is the benev menu</p>
			</benev-menu>

			<benev-header>
				<a href="https://github.com/benev-gg/deadass">github</a>
				<a href="https://discord.gg/BnZx2utdev">discord</a>
				<a href="https://benev.gg/">benev.gg</a>
			</benev-header>

			<benev-loader>
				<main>
					<h1>deadass.</h1>
				</main>
			</benev-loader>
		</body>
	</html>
`)

