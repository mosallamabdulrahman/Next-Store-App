import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** false on server + first client render, true after hydration. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
