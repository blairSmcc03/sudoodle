import type { KeyValueStore } from "./logic/persistence";
import type { Player } from "./logic/leaderboard";

const TOKEN_KEY = "sudoodle.token";
const PLAYER_KEY = "sudoodle.player";

/** Who this device belongs to, from its setup link. Unpaired devices default to "her". */
export function loadPlayer(store: KeyValueStore): Player {
  try {
    return store.getItem(PLAYER_KEY) === "him" ? "him" : "her";
  } catch {
    return "her";
  }
}

export function loadToken(store: KeyValueStore): string | null {
  try {
    return store.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

/**
 * Handles a setup link (`/?token=...&as=...`): stores the token and player and returns the URL with the
 * token removed, so it doesn't linger in the address bar or history. Returns null if the
 * URL has no token.
 */
export function pairFromUrl(store: KeyValueStore, href: string): string | null {
  const url = new URL(href);
  const token = url.searchParams.get("token");
  if (token === null) return null;
  if (token !== "") {
    try {
      store.setItem(TOKEN_KEY, token);
      const as = url.searchParams.get("as");
      if (as === "her" || as === "him") store.setItem(PLAYER_KEY, as);
    } catch {
      // Storage unavailable: this device just stays unpaired.
    }
  }
  url.searchParams.delete("token");
  url.searchParams.delete("as");
  return url.toString();
}
