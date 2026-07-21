
import {dom} from "@e280/sly"
import {signal} from "@e280/strata"
import {setupBenev} from "@benev/web"
import {Session} from "./parts/session.js"
import {mkArcadeView} from "./views/arcade/view.js"

const benev = await setupBenev()
const $session = signal(new Session())

dom.register({
	...benev.elements,
	ArcadeView: mkArcadeView($session),
})

