// discord_app/modules/waterwheels/discover/native/DiscoverJoiningState.tsx
import noop from "../../../../../_runtime/metro/00019__.js";

let set = new Set();
const map = new Map();
const size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/DiscoverJoiningState.tsx");

export function isDiscoverGuildJoining(arg0) {
  return set.has(arg0);
}
export function setDiscoverGuildJoining(arg0, arg1) {
  if (arg1) {
    set.add(arg0);
  } else {
    set.delete(arg0);
  }
  value = map.get(arg0);
  if (value != null) {
    const item = value.forEach((fn) => fn());
  }
}
export function useDiscoverGuildJoining(guildId) {
  noop = guildId;
  items = [guildId];
  const items1 = [guildId];
  const callback = noop.useCallback((arg0) => {
    closure_0 = arg0;
    set = map.get(closure_0);
    if (set == null) {
      const _Set = Set;
      set = new Set();
    }
    const result = map.set(closure_0, set);
    set.add(arg0);
    return () => {
      set.delete(closure_0);
      if (0 === set.size) {
        map.delete(closure_0);
      }
    };
  }, items);
  const callback1 = noop.useCallback(() => set.has(closure_0), items1);
  return noop.useSyncExternalStore(callback, callback1, callback1);
}
