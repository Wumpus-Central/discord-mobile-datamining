// discord_app/modules/conjure/preview/conjurePreviewTargets.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import EmbeddedSurfaceType from "../../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import ConjurePreviewMode from "ConjurePreviewMode.tsx";
import slugConjureChannelNameDefault from "../shared/slugConjureChannelName.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";

require = fn;
function getPreviewTargetLabel(view) {
  const mode = view.mode;
  if ("frame" === mode) {
    if (null != view.view) {
      let name = view.view.name;
    } else if (null == view.appChannel) {
      name = ConjurePreviewMode.getPreviewFrameSurfaceLabel(view.surface);
    } else {
      const intl4 = util.intl;
      const obj = { surface: ConjurePreviewMode.getPreviewFrameSurfaceLabel(view.surface), channel: view.appChannel };
      name = intl4.formatToPlainString(_modDef4499["6xVl+N"], obj);
    }
    return name;
  } else if ("widget" === mode) {
    const intl3 = util.intl;
    return intl3.string(_modDef4499.y5GiL1);
  } else if ("overlay" === mode) {
    const intl2 = util.intl;
    return intl2.string(_modDef4499["2940LX"]);
  } else if ("bot" === mode) {
    const intl = util.intl;
    if (true === view.commandsOnly) {
      let tjpaGN = _modDef4499["77MiS4"];
    } else {
      tjpaGN = _modDef4499.tjpaGN;
    }
    return intl.string(tjpaGN);
  }
}
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/preview/conjurePreviewTargets.tsx");

export function previewTargets(modes, frameSurfaceOptions) {
  closure_0 = frameSurfaceOptions;
  items = previewAppChannels;
  if (previewAppChannels === undefined) {
    items = [];
  }
  let items1 = views1;
  if (views1 === undefined) {
    items1 = [];
  }
  let commandsOnlyBot = arg4;
  return modes.flatMap((mode) => {
    if ("frame" === mode) {
      if (items1.length > 0) {
        let mapped = items1.map((id) => ({
          mode,
          surface: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL,
          view: { id: id.id, name: id.name },
        }));
      }
      return mapped;
    }
    if ("frame" === mode) {
      mapped = mode.flatMap((surface) => {
        mode = surface;
        if (surface === mode(items1[1]).EmbeddedSurfaceType.APP_CHANNEL) {
          if (length.length > 1) {
            let mapped = length.map((appChannel) => ({ mode: surface, surface, appChannel }));
          }
          return mapped;
        }
        mapped = [{ mode, surface }];
        const obj = { mode, surface };
      });
    } else {
      if ("bot" === mode) {
        commandsOnlyBot = undefined;
        if (commandsOnlyBot != null) {
          commandsOnlyBot = commandsOnlyBot.commandsOnlyBot;
        }
        if (true === commandsOnlyBot) {
          const obj2 = { mode, commandsOnly: true };
          items = [obj2];
          mapped = items;
        }
      }
      let obj = { mode };
      mapped = [obj];
    }
  });
}
export function previewTargetKey(activeFrameTarget) {
  if ("frame" !== activeFrameTarget.mode) {
    let mode = activeFrameTarget.mode;
  } else if (null != activeFrameTarget.view) {
    const _HermesInternal3 = HermesInternal;
    mode = "frame-view-" + activeFrameTarget.view.id;
  } else if (null == activeFrameTarget.appChannel) {
    const _HermesInternal2 = HermesInternal;
    mode = "frame-" + activeFrameTarget.surface;
  } else {
    const _HermesInternal = HermesInternal;
    mode = "frame-" + activeFrameTarget.surface + "-" + activeFrameTarget.appChannel;
  }
  return mode;
}
export function orderPreviewTargets(found, order) {
  if (null != order) {
    if (0 !== order.length) {
      if (found.length > 1) {
        const _Map = Map;
        const map = new Map();
        for (let num = 0; num < order.length; num = num + 1) {
          if (!map.has(order[num])) {
            let result = map.set(order[num], num);
          }
        }
        items = [];
        HermesBuiltin.arraySpread(found, 0);
        return items.sort((mode, mode2) => {
          if ("frame" !== mode.mode) {
            mode = mode.mode;
          } else if (null != mode.view) {
            const _HermesInternal3 = HermesInternal;
            mode = "frame-view-" + mode.view.id;
          } else if (null == mode.appChannel) {
            const _HermesInternal2 = HermesInternal;
            mode = "frame-" + mode.surface;
          } else {
            const _HermesInternal = HermesInternal;
            mode = "frame-" + mode.surface + "-" + mode.appChannel;
          }
          value = map.get(mode);
          if ("frame" !== mode2.mode) {
            mode2 = mode2.mode;
          } else if (null != mode2.view) {
            const _HermesInternal6 = HermesInternal;
            mode2 = "frame-view-" + mode2.view.id;
          } else if (null == mode2.appChannel) {
            const _HermesInternal5 = HermesInternal;
            mode2 = "frame-" + mode2.surface;
          } else {
            const _HermesInternal4 = HermesInternal;
            mode2 = "frame-" + mode2.surface + "-" + mode2.appChannel;
          }
          const value2 = map.get(mode2);
          if (null != value) {
            if (null != value2) {
              let num = value - value2;
            }
            return num;
          }
          num = -1;
          if (null == value) {
            let num2 = 0;
            if (null != value2) {
              num2 = 1;
            }
            num = num2;
          }
        });
      }
    }
  }
  const items1 = [...found];
  return items1;
}
export function movePreviewTarget(memo2, arg1, arg2) {
  if (arg1 !== arg2) {
    if (arg1 >= 0) {
      if (arg2 >= 0) {
        if (arg1 < memo2.length) {
          if (arg2 < memo2.length) {
            items = [];
            HermesBuiltin.arraySpread(memo2, 0);
            items.splice(arg2, 0, _slicedToArray(items.splice(arg1, 1), 1)[0]);
            return items;
          }
        }
      }
    }
  }
  const items1 = [...memo2];
  return items1;
}
export function mergePreviewTargetOrder(stateFromStores2, arr) {
  let num = arg2;
  if (arg2 === undefined) {
    num = 32;
  }
  if (null != stateFromStores2) {
    if (0 !== stateFromStores2.length) {
      const _Set = Set;
      set = new Set(arr);
      items = [];
      const _Set2 = Set;
      const set1 = new Set();
      let num2 = 0;
      const iter = stateFromStores2[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp4 = nextResult;
        if (set.has(nextResult)) {
          if (num2 < arr.length) {
            let tmp11 = +num2;
            num2 = tmp11 + 1;
            let tmp12 = arr[tmp11];
            let tmp13 = tmp12;
            if (!set1.has(tmp12)) {
              let addResult = set1.add(tmp13);
              arr = items.push(tmp13);
            }
          }
        } else if (!set1.has(tmp4)) {
          let addResult1 = set1.add(tmp4);
          let arr2 = items.push(tmp4);
        }
        continue;
      }
      if (num2 < arr.length) {
        do {
          let tmp19 = +num2;
          num2 = tmp19 + 1;
          let tmp20 = arr[tmp19];
          if (!set1.has(tmp20)) {
            let addResult2 = set1.add(tmp20);
            let arr6 = items.push(tmp20);
          }
        } while (num2 < arr.length);
      }
      if (items.length <= num) {
        return items;
      } else {
        let diff = items.length - num;
        const items1 = [];
        let diff1 = items.length - 1;
        if (0 <= diff1) {
          while (true) {
            if (diff > 0) {
              if (!set.has(items[diff1])) {
                let diff2 = diff - 1;
              }
              diff1 = diff1 - 1;
              diff = diff2;
              if (0 > diff1) {
                break;
              }
            }
            let arr7 = items1.push(items[diff1]);
            diff2 = diff;
          }
        }
        const reversed = items1.reverse();
        return items1.slice(0, num);
      }
    }
  }
  return arr.slice(0, num);
}
export function firstFramePreviewTarget(memo1) {
  const found = memo1.find((mode) => "frame" === mode.mode);
  let tmp2 = null;
  if (null != found) {
    const obj = { frameSurface: null, view: null, appChannel: null };
    ({ surface: obj.frameSurface, view } = found);
    if (view == null) {
      view = null;
    }
    obj.view = view;
    let appChannel = found.appChannel;
    if (appChannel == null) {
      appChannel = null;
    }
    obj.appChannel = appChannel;
    tmp2 = obj;
  }
  return tmp2;
}
export function activePreviewTarget(activeMode, frameSurface) {
  let tmp = appChannel;
  if (appChannel === undefined) {
    tmp = null;
  }
  let tmp2 = view;
  if (view === undefined) {
    tmp2 = null;
  }
  if (null == activeMode) {
    return null;
  } else if ("frame" !== activeMode) {
    const obj2 = { mode: activeMode };
  } else if (null != tmp2) {
    const obj3 = { mode: activeMode, surface: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL, view: tmp2 };
  } else if (null == tmp) {
    const obj4 = { mode: activeMode, surface: frameSurface };
  } else {
    const obj = { mode: activeMode, surface: frameSurface, appChannel: tmp };
  }
}
export { getPreviewTargetLabel };
export function getPreviewTabLabel(mode, previewTargetKeyResult) {
  if ("bot" === mode.mode) {
    const intl = util.intl;
    if (true === mode.commandsOnly) {
      let gThNz6 = _modDef4499["77MiS4"];
    } else {
      gThNz6 = _modDef4499.gThNz6;
    }
    return intl.string(gThNz6);
  } else {
    if ("frame" === mode.mode) {
      if (null != mode.view) {
        return mode.view.name;
      }
    }
    if ("frame" === mode.mode) {
      if (mode.surface === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL) {
        let appChannel = mode.appChannel;
        if (appChannel == null) {
          appChannel = slugConjureChannelNameDefault(previewTargetKeyResult);
        }
        if ("" !== appChannel) {
          const _HermesInternal = HermesInternal;
          return "#" + appChannel;
        }
      }
    }
    return getPreviewTargetLabel(mode);
  }
}
export function selectPreviewTarget(mode, setMode, setFrameSurface, setAppChannel, setView) {
  if ("frame" === mode.mode) {
    setFrameSurface(mode.surface);
    if (null != mode.appChannel) {
      if (setAppChannel != null) {
        setAppChannel(mode.appChannel);
      }
    }
    if (null != mode.view) {
      if (setView != null) {
        setView(mode.view.id);
      }
    }
  }
  setMode(mode.mode);
}
