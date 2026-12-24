// The browser-only play dock. The desktop pet is click-through and uses the
// context menu; a hosted page needs visible controls instead.

export type PlayAction = "pat" | "feed" | "wake";

export interface PlayDockLabels {
  /** Accessible name for the button group. */
  label: string;
  pat: string;
  feed: string;
  wake: string;
  hint: string;
}

export interface PlayDockActions {
  pat(): void;
  feed(): void;
  wake(): void;
}

const ICONS: Record<PlayAction, string> = { pat: "♥", feed: "●", wake: "☀" };
const KEYS: Record<PlayAction, string> = { pat: "P", feed: "F", wake: "W" };

function actionButton(action: PlayAction, run: () => void) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "play-dock__button";
  button.dataset.action = action;
  button.setAttribute("aria-keyshortcuts", KEYS[action]);

  const icon = document.createElement("span");
  icon.className = "play-dock__icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = ICONS[action];

  const label = document.createElement("span");


  button.append(icon, label);
  button.addEventListener("click", run);
  return {
    button,
    translate(text: string) {
      label.textContent = text;
      button.title = `${text} (${KEYS[action]})`;
      button.setAttribute("aria-label", button.title);
    },
  };
}

/** Adds the Pat / Feed / Wake controls to a plain browser page. */
export function mountPlayDock(actions: PlayDockActions) {
  const wrap = document.createElement("div");
  wrap.className = "play-dock-wrap";
  const dock = document.createElement("div");
  dock.className = "play-dock";
  dock.setAttribute("role", "group");
  const buttons = (["pat", "feed", "wake"] as const).map((key) => ({ key, ...actionButton(key, actions[key]) }));
  dock.append(...buttons.map(({ button }) => button));
  const hint = document.createElement("p");
  hint.className = "play-dock__hint";
  wrap.append(dock, hint);
  return {
    element: wrap,
    translate(labels: PlayDockLabels) {
      dock.setAttribute("aria-label", labels.label);
      for (const button of buttons) button.translate(labels[button.key]);
      hint.textContent = labels.hint;
    },
  };
}
