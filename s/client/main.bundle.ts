
import {dom} from "@e280/sly"
import {setupBenev} from "@benev/web"
import {ArcadeView} from "./views/arcade/view.js"

const benev = await setupBenev()

dom.register({
	...benev.elements,
	ArcadeView,
})

