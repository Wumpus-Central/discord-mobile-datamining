// discord_app/modules/app_channels/useAppChannelClosed.tsx
import useFrameBySurfaceDefault from "../frames/utils/useFrameBySurface.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import noop from "../../../_runtime/metro/00019__.js";

function subscribeClosedState(arg0) {
  closure_0 = arg0;
  set1.add(arg0);
  return () => {
    set1.delete(closure_0);
  };
}
const FramesConstants = fn(5580);
({ isLaunched: closure_4, makeFrameId: hasOwnProperty } = FramesConstants);
let set = new Set();
const map = new Map();
const map1 = new Map();
const set1 = new Set();
const size = fn(2);
let result = size.fileFinishedImporting("modules/app_channels/useAppChannelClosed.tsx");

export default function useAppChannelClosed(shouldStartClosed) {
  ({ applicationId, surface, isActive } = shouldStartClosed);
  if (isActive === undefined) {
    isActive = true;
  }
  _slicedToArray = undefined;
  let tmp = closure_5(applicationId, surface);
  importDefault = tmp;
  const tmp2 = useFrameBySurfaceDefault(applicationId, surface);
  [tmp4, tmp5] = noop.useState(null);
  dependencyMap = tmp5;
  let frameId;
  if (tmp4 != null) {
    frameId = tmp4.frameId;
  }
  if (frameId !== tmp) {
    set.delete(tmp);
    const obj3 = {
      frameId: tmp,
      hasLaunched: false,
      isClosed: null == tmp2 && shouldStartClosed.shouldStartClosed(),
      wasActive: isActive,
    };
    tmp5(obj3);
    const tmp24 = null == tmp2 && shouldStartClosed.shouldStartClosed();
  } else {
    if (isActive) {
      if (!tmp4.wasActive) {
        if (set.has(tmp)) {
          set.delete(tmp);
          const obj4 = { frameId: tmp, hasLaunched: closure_4(tmp2), isClosed: false, wasActive: true };
          tmp5(obj4);
        }
      }
    }
    if (!closure_4(tmp2)) {
      if (null == tmp2) {
        if (tmp4.hasLaunched) {
          if (!tmp4.isClosed) {
            const obj5 = {};
            let merged = Object.assign(tmp4);
            obj5.isClosed = true;
            obj5.wasActive = isActive;
            tmp5(obj5);
          }
        }
      }
      if (tmp4.wasActive !== isActive) {
        const obj6 = {};
        const merged1 = Object.assign(tmp4);
        obj6.wasActive = isActive;
        tmp5(obj6);
      }
    } else {
      set.delete(tmp);
      const obj7 = {};
      const merged2 = Object.assign(tmp4);
      obj7.hasLaunched = true;
      obj7.isClosed = false;
      obj7.wasActive = isActive;
      tmp5(obj7);
    }
  }
  items = [tmp];
  const effect = noop.useEffect(() => {
    function handleLaunch() {
      set.delete(handleLaunch);
      set((arg0) => {
        let tmp = arg0;
        if (null != arg0) {
          const obj = {};
          const merged = Object.assign(arg0);
          obj.hasLaunched = false;
          obj.isClosed = false;
          tmp = obj;
        }
        return tmp;
      });
    }
    value = map.get(handleLaunch);
    set = value;
    let obj2 = value;
    if (null == value) {
      const _Set = Set;
      set = new Set();
      const result = map.set(handleLaunch, set);
      obj2 = set;
    }
    obj2.add(handleLaunch);
    return () => {
      set.delete(closure_0);
      set.delete(handleLaunch);
      if (0 === set.size) {
        map.delete(closure_0);
      }
    };
  }, items);
  let frameId1;
  if (tmp4 != null) {
    frameId1 = tmp4.frameId;
  }
  _slicedToArray = tmp28;
  const items1 = [tmp, frameId1 === tmp && tmp4.isClosed];
  const effect1 = noop.useEffect(() => {
    if (closure_2) {
      let num = map1.get(closure_0);
      if (num == null) {
        num = 0;
      }
      const sum = num + 1;
      let result = map1.set(closure_0, sum);
      if (1 === sum) {
        let item = set1.forEach((fn) => fn());
      }
      return () => {
        let num = map1.get(closure_1_0);
        if (num == null) {
          num = 0;
        }
        const diff = num - 1;
        if (diff <= 0) {
          map1.delete(closure_1_0);
          const item = set1.forEach((fn) => fn());
        } else {
          const result = map1.set(closure_1_0, diff);
        }
      };
    }
  }, items1);
  return {
    isClosed: frameId1 === tmp && tmp4.isClosed,
    launch() {
      set.delete(closure_0);
      _undefined((arg0) => {
        let tmp = arg0;
        if (null != arg0) {
          const obj = {};
          const merged = Object.assign(arg0);
          obj.hasLaunched = false;
          obj.isClosed = false;
          tmp = obj;
        }
        return tmp;
      });
    },
  };
}
export function useIsAppChannelClosed(arg0) {
  closure_0 = arg0;
  return noop.useSyncExternalStore(subscribeClosedState, () => {
    let hasItem = null != closure_0;
    if (hasItem) {
      hasItem = map1.has(tmp);
    }
    return hasItem;
  });
}
export function markAppChannelExiting(frameId) {
  set.add(frameId);
}
export function requestAppChannelLaunch(arg0) {
  set.delete(arg0);
  value = map.get(arg0);
  if (value != null) {
    const item = value.forEach((fn) => fn());
  }
}
