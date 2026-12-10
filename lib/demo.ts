import { DEFAULT_MODE, MODES, type ModeId } from "./notes";

export type Phase = "idle" | "recording";

export interface DemoState {
  modeId: ModeId;
  phase: Phase;
}

export type DemoAction = { type: "select"; id: ModeId } | { type: "record" } | { type: "settle" };

export const initialDemoState: DemoState = { modeId: DEFAULT_MODE, phase: "idle" };

const MODE_IDS: ModeId[] = MODES.map((mode) => mode.id);

export function demoReducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case "select":
      if (!MODE_IDS.includes(action.id)) return state;
      if (state.modeId === action.id && state.phase === "idle") return state;
      return { modeId: action.id, phase: "idle" };
    case "record":
      return state.phase === "recording" ? state : { ...state, phase: "recording" };
    case "settle":
      return state.phase === "recording" ? { ...state, phase: "idle" } : state;
    default:
      return state;
  }
}
