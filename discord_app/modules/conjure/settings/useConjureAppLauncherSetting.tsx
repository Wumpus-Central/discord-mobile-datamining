// discord_app/modules/conjure/settings/useConjureAppLauncherSetting.tsx
import conjureViewPlacement from "../views/conjureViewPlacement.tsx";
import ConjureViewsActionCreators from "../views/ConjureViewsActionCreators.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjurePublishStatusStore from "../publish/ConjurePublishStatusStore.tsx";
import ConjurePendingViewPlacementStore from "../views/ConjurePendingViewPlacementStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/settings/useConjureAppLauncherSetting.tsx");

export default function useConjureAppLauncherSetting(arg0) {
  _require = arg0;
  items = [views1];
  const items1 = [arg0];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      const project = ConjureProjectStore.getProject(closure_0);
      let install_scope;
      if (project != null) {
        install_scope = project.install_scope;
      }
      return install_scope;
    },
    items1,
  );
  let obj = require("initialize");
  const tmp = _require;
  let tmp2 = stateFromStores1;
  const items2 = [ConjurePublishStatusStore];
  const items3 = [arg0];
  stateFromStores1 = require("initialize").useStateFromStores(
    items2,
    () => ConjurePublishStatusStore.getPublishStatus(closure_0),
    items3,
  );
  let obj2 = require("initialize");
  const items4 = [memo];
  const items5 = [arg0];
  const stateFromStores2 = require("initialize").useStateFromStores(
    items4,
    () => ConjurePendingViewPlacementStore.getPending(closure_0),
    items5,
  );
  _slicedToArray = tmp6;
  let views;
  if (stateFromStores1 != null) {
    views = stateFromStores1.views;
  }
  if (views == null) {
    views = null;
  }
  views1 = undefined;
  if (views != null) {
    views1 = views.views;
  }
  if (views1 == null) {
    views1 = null;
  }
  let isConjureLiveResult = null != stateFromStores1;
  if (isConjureLiveResult) {
    isConjureLiveResult = tmp(tmp2[6]).isConjureLive(stateFromStores1.publishState);
    const tmpResult = tmp(tmp2[6]);
  }
  ConjurePublishStatusStore = isConjureLiveResult;
  const items6 = [isConjureLiveResult, "user" === stateFromStores, stateFromStores1, views];
  memo = views.useMemo(() => {
    if (null != views) {
      if (null != stateFromStores1) {
        const obj2 = { personal, live: isConjureLiveResult, buildAppChannels: tmp2.previewAppChannels };
        const result = conjureViewPlacement.initialConjureViewPlacement(views, obj2);
        let result1 = result;
        if (!personal) {
          result1 = conjureViewPlacement.withConjureNewViewChannels(result, views);
          const tmp3Result = conjureViewPlacement;
        }
        return result1;
      }
    }
    return null;
  }, items6);
  let tmp11 = !tmp6;
  if ("user" !== stateFromStores) {
    tmp11 = null != memo;
  }
  if (tmp11) {
    tmp11 = null != views1;
  }
  if (tmp11) {
    tmp11 = views1.length > 0;
  }
  if (tmp11) {
    tmp11 = memo.appChannels.length > 0;
  }
  if (null != stateFromStores2) {
    let requestedAppLauncher = null != stateFromStores2.activity || null != stateFromStores2.voiceChannel;
    const tmp17 = null != stateFromStores2.activity || null != stateFromStores2.voiceChannel;
  } else {
    if (!tmp6) {
      let requestedAppLauncher1;
      if (views != null) {
        requestedAppLauncher1 = views.requestedAppLauncher;
      }
      if (null != requestedAppLauncher1) {
        requestedAppLauncher = views.requestedAppLauncher;
      }
    }
    if (!isConjureLiveResult) {
      let tmp13 = null != memo;
      if (tmp13) {
        tmp13 = null != memo.activity || null != memo.voiceChannel;
        const tmp14 = null != memo.activity || null != memo.voiceChannel;
      }
    }
    let tmp15 = null != views.mounts.activity;
    if (!tmp15) {
      views = views.mounts.voiceChannel;
      tmp15 = null != views;
    }
    tmp13 = tmp15;
  }
  let obj3 = require("initialize");
  [tmp19, closure_8] = views.useState(undefined);
  let tmp20 = tmp19;
  if (tmp19 == null) {
    tmp20 = requestedAppLauncher;
  }
  requestedAppLauncher = tmp20;
  let tmp21 = tmp11;
  if (tmp11) {
    tmp21 = undefined !== tmp19;
  }
  if (tmp21) {
    tmp21 = tmp19 !== requestedAppLauncher;
  }
  closure_10 = tmp21;
  const items7 = [requestedAppLauncher];
  const items8 = [tmp20, tmp21, memo, arg0, views1];
  const callback = obj5.useCallback((arg0) => {
    let tmp2;
    if (arg0 !== requestedAppLauncher) {
      tmp2 = arg0;
    }
    return closure_1_8(tmp2);
  }, items7);
  const tmp18 = _slicedToArray(views.useState(undefined), 2);
  return {
    available: tmp11,
    checked: tmp20,
    hasEdit: tmp21,
    onChange: callback,
    submit: views.useCallback(() => {
      if (closure_10) {
        if (null != memo) {
          if (null != views1) {
            let obj4 = { activity: null, voiceChannel: null };
            if (requestedAppLauncher) {
              obj4.activity = conjureViewPlacement.conjureViewForSurface("activity", memo, views1);
              obj4.voiceChannel = conjureViewPlacement.conjureViewForSurface("voice_channel", memo, views1);
              let tmp3 = obj4;
            } else {
              tmp3 = obj4;
            }
            obj4 = ConjureViewsActionCreators.setConjurePendingViewPlacement(closure_0, tmp3);
            closure_1_8(undefined);
          }
        }
      }
    }, items8),
  };
}
