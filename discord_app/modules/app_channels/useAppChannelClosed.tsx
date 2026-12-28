// discord_app/modules/app_channels/useAppChannelClosed.tsx
import useFrameBySurfaceDefault from "../frames/utils/useFrameBySurface.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import noop from "../../../_runtime/metro/00019__.js";

const FramesConstants = fn(5580);
({ isLaunched: closure_4, makeFrameId: hasOwnProperty } = FramesConstants);
const set = new Set();
const size = fn(2);
const result = size.fileFinishedImporting("modules/app_channels/useAppChannelClosed.tsx");

export default function useAppChannelClosed(shouldStartClosed) {
  ({ applicationId, surface, isActive } = shouldStartClosed);
  if (isActive === undefined) {
    isActive = true;
  }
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
  const effect = noop.useEffect(
    () => () => {
      set.delete(closure_1_0);
    },
    items,
  );
  let frameId1;
  if (tmp4 != null) {
    frameId1 = tmp4.frameId;
  }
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
export function markAppChannelExiting(frameId) {
  set.add(frameId);
}
