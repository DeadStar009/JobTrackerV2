import { useEffect } from "react";

type ShortcutMap = Record<string, () => void>;

export function useShortcuts(map: ShortcutMap) {
  useEffect(() => {
    function handler(event: KeyboardEvent) {
      if (event.defaultPrevented) return;
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA"].includes(target.tagName)) return;
      const combo = [
        event.metaKey ? "Meta" : "",
        event.ctrlKey ? "Ctrl" : "",
        event.shiftKey ? "Shift" : "",
        event.altKey ? "Alt" : "",
        event.key.toUpperCase(),
      ]
        .filter(Boolean)
        .join("+");

      const action = map[combo];
      if (action) {
        event.preventDefault();
        action();
      }
    }

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [map]);
}
