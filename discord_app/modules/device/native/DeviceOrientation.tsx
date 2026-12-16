// discord_app/modules/device/native/DeviceOrientation.tsx
import ReactBatchUpdates from "../../../../discord_common/js/shared/utils/ReactBatchUpdates.native.tsx";
import PlatformUtils from "../../../utils/PlatformUtils.tsx";
import DeviceUtils from "../../../utils/native/DeviceUtils.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import get_ActivityIndicator_mod from "../../../../_runtime/metro/09060__.js";

require = fn;
function handleOrientationChange(initialOrientation) {
  if (obj.isIOS()) {
    const orientationLock = obj3.getState().orientationLock;
    if (c10) {
      if ("LANDSCAPE" === initialOrientation) {
        if ("LANDSCAPE" === orientationLock) {
          c9 = false;
          const orientationLock3 = obj3.getState().orientationLock;
          if (!tmpResult.isAndroid()) {
            if (tmpResult11.isIOS()) {
              DeviceUtils.getSystemVersionMajor() >= 16;
              const tmpResult12 = DeviceUtils;
            }
            tmpResult11 = PlatformUtils;
          }
          tmpResult = PlatformUtils;
          get_ActivityIndicator.ignoreAutoRotate(false);
          const result = get_ActivityIndicator.unlockAllOrientations();
          ReactBatchUpdates.batchUpdates(() => {
            state.setState({ orientationLock: null });
          });
          c10 = false;
          const tmpResult13 = ReactBatchUpdates;
        }
      } else if ("PORTRAIT" === initialOrientation) {
        if ("PORTRAIT" === orientationLock) {
          c9 = false;
          const orientationLock2 = obj3.getState().orientationLock;
          if (!tmpResult14.isAndroid()) {
            if (tmpResult15.isIOS()) {
              DeviceUtils.getSystemVersionMajor() >= 16;
              const tmpResult16 = DeviceUtils;
            }
            tmpResult15 = PlatformUtils;
          }
          tmpResult14 = PlatformUtils;
          get_ActivityIndicator.ignoreAutoRotate(false);
          const result1 = get_ActivityIndicator.unlockAllOrientations();
          ReactBatchUpdates.batchUpdates(() => {
            state.setState({ orientationLock: null });
          });
          c10 = false;
          const tmpResult17 = ReactBatchUpdates;
        }
      }
    }
  }
  if (global !== initialOrientation) {
    global = initialOrientation;
    const orientationLock4 = obj3.getState().orientationLock;
    let hasItem = null != orientationLock4;
    if (hasItem) {
      hasItem = closure_6.includes(orientationLock4);
    }
    if ("LANDSCAPE" === global) {
      if (!hasItem) {
        ReactBatchUpdates.batchUpdates(() => obj3.setState({ orientation: constants.LANDSCAPE }));
        const tmpResult18 = ReactBatchUpdates;
      }
    }
    let tmp18 = "PORTRAIT" === global;
    if (!tmp18) {
      let isIpadOSResult = DeviceUtils.isIpadOS();
      if (isIpadOSResult) {
        isIpadOSResult = "PORTRAITUPSIDEDOWN" === global;
      }
      tmp18 = isIpadOSResult;
      const tmpResult19 = DeviceUtils;
    }
    if (tmp18) {
      tmp18 = "LANDSCAPE" !== orientationLock4;
    }
    if (tmp18) {
      ReactBatchUpdates.batchUpdates(() => obj3.setState({ orientation: constants.PORTRAIT }));
      const tmpResult20 = ReactBatchUpdates;
    }
  }
  obj = PlatformUtils;
}
function lockOrientationForiOS(PORTRAIT) {
  let isAndroidResult = PlatformUtils.isAndroid();
  if (!isAndroidResult) {
    let isIpadOSResult = DeviceUtils.isIpadOS();
    if (isIpadOSResult) {
      isIpadOSResult = null == PORTRAIT;
    }
    isAndroidResult = isIpadOSResult;
    const tmpResult = DeviceUtils;
  }
  if (!isAndroidResult) {
    if (null != PORTRAIT) {
      c9 = false;
      get_ActivityIndicator.ignoreAutoRotate(false);
      c10 = false;
      if ("LANDSCAPE" === PORTRAIT) {
        get_ActivityIndicator.lockToLandscapeLeft();
        const tmp9Result = get_ActivityIndicator;
        ReactBatchUpdates.batchUpdates(() => {
          obj3.setState({ orientationLock: "LANDSCAPE" });
        });
        const tmpResult3 = ReactBatchUpdates;
      } else {
        get_ActivityIndicator.lockToPortrait();
        const tmp9Result2 = get_ActivityIndicator;
        ReactBatchUpdates.batchUpdates(() => {
          obj3.setState({ orientationLock: "PORTRAIT" });
        });
        const tmpResult4 = ReactBatchUpdates;
      }
    } else {
      let flag;
      if (global != null) {
        flag = global();
      }
      if (flag == null) {
        flag = false;
      }
      applyDefaultOrientation(flag);
    }
  }
}
function applyDefaultOrientation(flag) {
  c9 = false;
  if (flag) {
    const orientationLock = obj3.getState().orientationLock;
    if (!obj4.isAndroid()) {
      if (tmp8Result.isIOS()) {
        DeviceUtils.getSystemVersionMajor() >= 16;
        const tmp8Result3 = DeviceUtils;
      }
      tmp8Result = PlatformUtils;
    }
    obj4 = PlatformUtils;
    get_ActivityIndicator.ignoreAutoRotate(false);
    const result = get_ActivityIndicator.unlockAllOrientations();
    ReactBatchUpdates.batchUpdates(() => {
      state.setState({ orientationLock: null });
    });
    const tmp8Result4 = ReactBatchUpdates;
  } else {
    get_ActivityIndicator.ignoreAutoRotate(false);
    c10 = false;
    get_ActivityIndicator.lockToPortrait();
    obj3 = ReactBatchUpdates;
    obj3.batchUpdates(() => {
      obj3.setState({ orientationLock: "PORTRAIT" });
    });
  }
  c9 = true;
}
const AppState = fn(17).AppState;
const OrientationType = { PORTRAIT: 0, [0]: "PORTRAIT", LANDSCAPE: 1, [1]: "LANDSCAPE" };
let closure_6 = ["PORTRAIT", "PORTRAITUPSIDEDOWN"];
const module_560 = fn(560);
let obj3 = module_560.create(() => {
  obj = { orientation: obj.PORTRAIT, orientationLock: null };
  return obj;
});
let global = null;
let c9 = false;
let c10 = false;
let get_ActivityIndicator = get_ActivityIndicator_mod;
let result = get_ActivityIndicator.addOrientationDegreesChangeListener(function handleOrientationDegreesChange(arg0) {
  let tmp = arg0 >= 0;
  if (tmp) {
    tmp = arg0 <= 5;
  }
  if (!tmp) {
    tmp = arg0 >= 355;
  }
  let str = "PORTRAIT";
  if (tmp !== true) {
    let tmp2 = arg0 >= 85;
    if (tmp2) {
      tmp2 = arg0 <= 95;
    }
    str = "LANDSCAPE-RIGHT";
    if (tmp2 !== true) {
      let tmp3 = arg0 >= 175;
      if (tmp3) {
        tmp3 = arg0 <= 185;
      }
      str = "PORTRAITUPSIDEDOWN";
      if (tmp3 !== true) {
        let tmp4 = arg0 >= 265;
        if (tmp4) {
          tmp4 = arg0 <= 275;
        }
        str = "LANDSCAPE-LEFT";
        if (tmp4 !== true) {
          str = "UNKNOWN";
        }
      }
    }
  }
  if ("LANDSCAPE-LEFT" !== str) {
    if ("LANDSCAPE-RIGHT" !== str) {
      if ("PORTRAIT" === str) {
        if (c10) {
          if ("PORTRAIT" === obj3.getState().orientationLock) {
            c9 = false;
            const orientationLock = obj12.getState().orientationLock;
            if (!obj13.isAndroid()) {
              if (tmp17Result.isIOS()) {
                DeviceUtils.getSystemVersionMajor() >= 16;
                const tmp17Result3 = DeviceUtils;
              }
              tmp17Result = PlatformUtils;
            }
            obj3 = get_ActivityIndicator;
            obj3.ignoreAutoRotate(false);
            obj13 = PlatformUtils;
            const result = get_ActivityIndicator.unlockAllOrientations();
            ReactBatchUpdates.batchUpdates(() => {
              state.setState({ orientationLock: null });
            });
            c10 = false;
            const tmp17Result4 = ReactBatchUpdates;
          }
        }
        obj12 = obj3;
      }
    }
  }
  if (c10) {
    if ("LANDSCAPE" === tmp10) {
      c9 = false;
      const orientationLock2 = obj6.getState().orientationLock;
      if (!obj14.isAndroid()) {
        if (tmp19Result.isIOS()) {
          DeviceUtils.getSystemVersionMajor() >= 16;
          const tmp19Result3 = DeviceUtils;
        }
        tmp19Result = PlatformUtils;
      }
      obj14 = PlatformUtils;
      get_ActivityIndicator.ignoreAutoRotate(false);
      const result1 = get_ActivityIndicator.unlockAllOrientations();
      ReactBatchUpdates.batchUpdates(() => {
        state.setState({ orientationLock: null });
      });
      c10 = false;
      const tmp19Result4 = ReactBatchUpdates;
    }
  }
  obj6 = obj3;
});
let get_ActivityIndicator = get_ActivityIndicator_mod;
let result1 = get_ActivityIndicator.addOrientationListener(handleOrientationChange);
let get_ActivityIndicator = get_ActivityIndicator_mod;
const result2 = handleOrientationChange(get_ActivityIndicator.getInitialOrientation());
const listener = AppState.addEventListener("change", function applyLockStateOnAppActive(event) {
  const orientationLock = obj3.getState().orientationLock;
  if ("active" === event) {
    if (null != orientationLock) {
      c9 = false;
      let obj4 = importDefault;
      get_ActivityIndicator.ignoreAutoRotate(true);
      c10 = false;
      if ("LANDSCAPE" === orientationLock) {
        obj4(9060).lockToLandscapeLeft();
        obj4 = ReactBatchUpdates;
        obj4.batchUpdates(() => {
          obj3.setState({ orientationLock: "LANDSCAPE" });
        });
        const obj4Result = obj4(9060);
      } else {
        obj4(9060).lockToPortrait();
        const obj = obj4(9060);
        ReactBatchUpdates.batchUpdates(() => {
          obj3.setState({ orientationLock: "PORTRAIT" });
        });
      }
    }
  }
});
const size = fn(2);
const result3 = size.fileFinishedImporting("modules/device/native/DeviceOrientation.tsx");

export { OrientationType };
export const useStore = obj3;
export { handleOrientationChange };
export function unlockOrientation(unlockAfterRotatingToPreviousLock) {
  c9 = false;
  if (obj.isAndroid()) {
    if (unlockAfterRotatingToPreviousLock.unlockAfterRotatingToPreviousLock) {
      if (null != obj3.getState().orientationLock) {
        c10 = true;
      }
    }
  } else {
    if (tmpResult.isIOS()) {
      DeviceUtils;
    }
    tmpResult = PlatformUtils;
  }
  obj = PlatformUtils;
  get_ActivityIndicator.ignoreAutoRotate(false);
  const result = get_ActivityIndicator.unlockAllOrientations();
  ReactBatchUpdates.batchUpdates(() => {
    state.setState({ orientationLock: null });
  });
  const tmpResult4 = ReactBatchUpdates;
}
export function lockOrientation(PORTRAIT, flag) {
  c9 = false;
  if (flag == null) {
    flag = false;
  }
  get_ActivityIndicator.ignoreAutoRotate(flag);
  c10 = false;
  if ("LANDSCAPE" === PORTRAIT) {
    get_ActivityIndicator.lockToLandscapeLeft();
    const tmpResult = get_ActivityIndicator;
    ReactBatchUpdates.batchUpdates(() => {
      obj3.setState({ orientationLock: "LANDSCAPE" });
    });
  } else {
    get_ActivityIndicator.lockToPortrait();
    const tmpResult2 = get_ActivityIndicator;
    ReactBatchUpdates.batchUpdates(() => {
      obj3.setState({ orientationLock: "PORTRAIT" });
    });
  }
}
export { lockOrientationForiOS };
export function synchronizeDefaultOrientation() {
  if (c9) {
    let flag;
    if (global != null) {
      flag = global();
    }
    if (flag == null) {
      flag = false;
    }
    let tmp3 = "PORTRAIT";
    if (flag) {
      tmp3 = null;
    }
    if (obj3.getState().orientationLock !== tmp3) {
      applyDefaultOrientation(flag);
    }
  }
}
export function setLandscapeEnabledGetter(fn) {
  let isIOSResult = PlatformUtils.isIOS();
  if (isIOSResult) {
    isIOSResult = !DeviceUtils.isIpadOS();
    const tmpResult = DeviceUtils;
  }
  if (isIOSResult) {
    isIOSResult = null == global;
  }
  if (isIOSResult) {
    global = fn;
    if (c9) {
      let flag;
      if (fn != null) {
        flag = fn();
      }
      if (flag == null) {
        flag = false;
      }
      let tmp10 = "PORTRAIT";
      if (flag) {
        tmp10 = null;
      }
      if (obj3.getState().orientationLock !== tmp10) {
        applyDefaultOrientation(flag);
      }
    }
  }
}
export function getOrientation() {
  return obj3.getState().orientation;
}
export function getOrientationLock() {
  return obj3.getState().orientationLock;
}
export function useOrientation() {
  return obj3().orientation;
}
export function useOrientationListener(handleOrientationChange) {
  closure_0 = handleOrientationChange;
  items = [handleOrientationChange];
  const effect = noop.useEffect(() => obj3.subscribe(closure_0), items);
}
export function restoreDefaultOrientation() {
  if (obj.isIOS()) {
    if (!tmpResult.isIpadOS()) {
      let tmp3 = "PORTRAIT";
      if ("PORTRAIT" === obj3.getState().orientationLock) {
        c9 = true;
        c10 = false;
        let flag3;
        if (global != null) {
          flag3 = global();
        }
        if (flag3 == null) {
          flag3 = false;
        }
        if (flag3) {
          tmp3 = null;
        }
        if (obj3.getState().orientationLock !== tmp3) {
          applyDefaultOrientation(flag3);
        }
      }
    }
    tmpResult = DeviceUtils;
  }
  c9 = false;
  const orientationLock = obj3.getState().orientationLock;
  obj = PlatformUtils;
  if (!tmpResult5.isAndroid()) {
    if (tmpResult6.isIOS()) {
      DeviceUtils.getSystemVersionMajor() >= 16;
      const tmpResult7 = DeviceUtils;
    }
    tmpResult6 = PlatformUtils;
  }
  tmpResult5 = PlatformUtils;
  get_ActivityIndicator.ignoreAutoRotate(false);
  const result = get_ActivityIndicator.unlockAllOrientations();
  ReactBatchUpdates.batchUpdates(() => {
    state.setState({ orientationLock: null });
  });
  lockOrientationForiOS();
  const tmpResult8 = ReactBatchUpdates;
}
