export type CopyStatus = "idle" | "copied" | "failed";

export interface CopyState {
  status: CopyStatus;
}

export type CopyAction = { type: "result"; ok: boolean } | { type: "reset" };

export const initialCopyState: CopyState = { status: "idle" };

export function copyReducer(state: CopyState, action: CopyAction): CopyState {
  switch (action.type) {
    case "result":
      return { status: action.ok ? "copied" : "failed" };
    case "reset":
      return state.status === "idle" ? state : initialCopyState;
    default:
      return state;
  }
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      return ok;
    } catch {
      return false;
    }
  }
}
