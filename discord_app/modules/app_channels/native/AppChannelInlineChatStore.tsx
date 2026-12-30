// discord_app/modules/app_channels/native/AppChannelInlineChatStore.tsx
import noop from "../../../../_runtime/metro/00019__.js";

function notify() {
  for (const item10005 of set1) {
    let item10005Result = item10005();
    continue;
  }
}
function subscribe(arg0) {
  closure_0 = arg0;
  set1.add(arg0);
  return () => {
    set1.delete(closure_0);
  };
}
let set = new Set();
const map = new Map();
const set1 = new Set();
const size = fn(2);
let result = size.fileFinishedImporting("modules/app_channels/native/AppChannelInlineChatStore.tsx");

export function isAppChannelInlineChatOpen(arg0) {
  return set.has(arg0);
}
export function openAppChannelInlineChat(arg0) {
  if (!set.has(arg0)) {
    set.add(arg0);
    notify();
  }
}
export function closeAppChannelInlineChat(arg0) {
  if (set.delete(arg0)) {
    notify();
  }
}
export function useIsAppChannelInlineChatOpen(arg0) {
  noop = arg0;
  return noop.useSyncExternalStore(
    subscribe,
    () => set.has(closure_0),
    () => false,
  );
}
export function useAppChannelInlineChatOwner(arg0, arg1, current) {
  noop = arg0;
  closure_1 = arg1;
  closure_3 = noop.useRef(current);
  items = [current];
  const layoutEffect = noop.useLayoutEffect(() => {
    closure_3.current = current;
  }, items);
  const items1 = [arg0, arg1];
  const effect = noop.useEffect(() => {
    if (set) {
      const _Symbol = Symbol;
      const SymbolResult = Symbol("AppChannelInlineChatOwner");
      closure_0 = SymbolResult;
      value = current.get(closure_0);
      if (null == value) {
        const _Set = Set;
        set = new Set();
        const result = current.set(closure_0, set);
        value = set;
      }
      value.add(SymbolResult);
      return () => {
        value = map.get(closure_0);
        if (value != null) {
          value.delete(SymbolResult);
        }
        let tmp4 = null != value;
        if (tmp4) {
          tmp4 = 0 === value.size;
        }
        if (tmp4) {
          map.delete(closure_0);
        }
        queueMicrotask(() => {
          value = closure_2_2.get(closure_1_0);
          let num;
          if (value != null) {
            num = value.size;
          }
          if (num == null) {
            num = 0;
          }
          let hasItem = 0 === num;
          if (hasItem) {
            hasItem = set.has(closure_1_0);
          }
          if (hasItem) {
            current = ref.current;
            if (current != null) {
              current();
            }
            if (set.delete(closure_1_0)) {
              closure_2_4();
            }
          }
        });
      };
    }
  }, items1);
}
