
import {consolidate} from "@benev/archimedes"
import {Context} from "./context.js"

export const makeSimulateFn = (context: Context) => consolidate(context, {
	input_player_velocity: _context => () => {},
	seeking: _context => () => {},
	physics: _context => () => {},
	death: _context => () => {},
	spawn_baddies: _context => () => {},
	update_game_state: ({$phase, $clock}) => () => {
		if ($phase() === "play")
			$clock($clock() + context.dt)
	},
})

