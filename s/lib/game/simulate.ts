
import {consolidate} from "@benev/archimedes"
import {Context} from "./context.js"

export const makeSimulateFn = (context: Context) => consolidate(context, {
	input_player_velocity: _context => () => {},
	seeking: _context => () => {},
	physics: _context => () => {},
	death: _context => () => {},
	spawn_baddies: _context => () => {},
	update_game_state: ({entities, change}) => () => {
		for (const [id, {state}] of entities.select("state")) {
			if (state.phase === "play") {
				const ticks = state.ticks + 1
				change.set(id, {state: {...state, ticks}})
			}
		}
	},
})

