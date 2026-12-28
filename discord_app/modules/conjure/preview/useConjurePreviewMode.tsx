// discord_app/modules/conjure/preview/useConjurePreviewMode.tsx
import EmbeddedSurfaceType from "../../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import conjurePreviewSurface from "conjurePreviewSurface.tsx";
import conjurePreviewFrameSurfaces from "conjurePreviewFrameSurfaces.tsx";
import leaveFrame from "../../frames/leaveFrame.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";

require = fn;
let closure_6 = [];
let closure_7 = [];
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/preview/useConjurePreviewMode.tsx");

export function useConjurePreviewMode(applicationId) {
  applicationId = applicationId.applicationId;
  ({ previewApplicationId, declaredActivity, previewSupportedSurfaces } = applicationId);
  let flag = applicationId.mainCardOnly;
  ({ installScope, ownerAuthorizationRevoked, testAppAuthorizationMissing } = applicationId);
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = applicationId.supportsOverlay;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let previewAppChannels = applicationId.previewAppChannels;
  if (previewAppChannels === undefined) {
    previewAppChannels = first1;
  }
  let previewViews = applicationId.previewViews;
  if (previewViews === undefined) {
    previewViews = first2;
  }
  ({ initialSelection, onSelectionChange } = applicationId);
  first1 = undefined;
  first2 = undefined;
  let first3;
  closure_10 = undefined;
  let memo;
  let frameSurface;
  let id1;
  let mode;
  if (initialSelection != null) {
    mode = initialSelection.mode;
  }
  if (mode == null) {
    mode = null;
  }
  const tmp3 = previewViews(onSelectionChange.useState(mode), 2);
  mode = tmp3[0];
  let frameSurface1;
  if (initialSelection != null) {
    frameSurface1 = initialSelection.frameSurface;
  }
  if (frameSurface1 == null) {
    frameSurface1 = null;
  }
  const tmp2Result = previewViews(onSelectionChange.useState(frameSurface1), 2);
  first1 = tmp2Result[0];
  let appChannel1;
  if (initialSelection != null) {
    appChannel1 = initialSelection.appChannel;
  }
  if (appChannel1 == null) {
    appChannel1 = null;
  }
  const tmp2Result4 = previewViews(onSelectionChange.useState(appChannel1), 2);
  first2 = tmp2Result4[0];
  let view1;
  if (initialSelection != null) {
    view1 = initialSelection.view;
  }
  if (view1 == null) {
    view1 = null;
  }
  const tmp2Result5 = previewViews(onSelectionChange.useState(view1), 2);
  first3 = tmp2Result5[0];
  const tmp2Result6 = previewViews(onSelectionChange.useState(applicationId), 2);
  const first4 = tmp2Result6[0];
  if (first4 !== applicationId) {
    tmp2Result6[1](applicationId);
    if (null != first4) {
      let mode1;
      if (initialSelection != null) {
        mode1 = initialSelection.mode;
      }
      if (mode1 == null) {
        mode1 = null;
      }
      tmp5(mode1);
      let frameSurface2;
      if (initialSelection != null) {
        frameSurface2 = initialSelection.frameSurface;
      }
      if (frameSurface2 == null) {
        frameSurface2 = null;
      }
      tmp9(frameSurface2);
      let appChannel2;
      if (initialSelection != null) {
        appChannel2 = initialSelection.appChannel;
      }
      if (appChannel2 == null) {
        appChannel2 = null;
      }
      tmp13(appChannel2);
      let view2;
      if (initialSelection != null) {
        view2 = initialSelection.view;
      }
      if (view2 == null) {
        view2 = null;
      }
      tmp17(view2);
    }
  }
  onSelectionChange.useRef(onSelectionChange);
  const layoutEffect = onSelectionChange.useLayoutEffect(() => {
    closure_9.current = onSelectionChange;
  });
  items = [mode, first1, first2, first3];
  const effect = onSelectionChange.useEffect(() => {
    const current = ref.current;
    if (current != null) {
      const obj = { mode, frameSurface: first1, appChannel: first2, view: first3 };
      current(obj);
    }
  }, items);
  let tmp31 = null;
  if (null != previewApplicationId) {
    tmp31 = null;
    if (previewApplicationId === applicationId) {
      tmp31 = previewApplicationId;
    }
  }
  const items1 = [mode];
  const stateFromStores = applicationId(previewAppChannels[3]).useStateFromStores(items1, () => first.getId());
  const obj2 = applicationId(previewAppChannels[3]);
  const tmp36 = tmp31;
  const applicationWidgetConfig = previewSupportedSurfaces(previewAppChannels[4])(
    stateFromStores,
    tmp36,
  ).applicationWidgetConfig;
  let surfaces;
  if (applicationWidgetConfig != null) {
    surfaces = applicationWidgetConfig.surfaces;
  }
  const tmp35 = previewSupportedSurfaces(previewAppChannels[4]);
  let result = applicationId(previewAppChannels[5]).profileSurfaceAvailability(surfaces);
  if (null == tmp31) {
    const data = tmp32(tmp33[6]).useApplication(previewApplicationId).data;
    let tmp42 = null != previewApplicationId;
    if (tmp42) {
      let id;
      if (data != null) {
        const bot = data.bot;
        if (bot != null) {
          id = bot.id;
        }
      }
      tmp42 = null != id;
    }
    const tmp32Result8 = tmp32(tmp33[6]);
    const application = tmp32(tmp33[6]).useApplication(applicationId);
    ({ data: data2, isLoading } = application);
    if (!declaredActivity) {
      declaredActivity = tmp32(tmp33[7]).canLaunchContextlessFrame(data2);
      const tmp32Result10 = tmp32(tmp33[7]);
    }
    const tmp32Result9 = tmp32(tmp33[6]);
    const obj3 = { legacy: null, widgetResolvable: null, botDmResolvable: null };
    const obj4 = { hasFrame: declaredActivity, hasProfileWidget: tmp39, hasBotDm: tmp42 };
    obj3.legacy = obj4;
    obj3.widgetResolvable = null != tmp31;
    obj3.botDmResolvable = tmp42;
    const result1 = tmp32(tmp33[5]).previewCapabilitiesFromSurfaces(previewSupportedSurfaces, obj3);
    closure_10 = tmp48;
    const tmp32Result11 = tmp32(tmp33[5]);
    const obj5 = { installScope };
    const merged = Object.assign(result1);
    obj5.hasFrame = result1.hasFrame || previewViews.length > 0;
    obj5.hasOverlay = flag2;
    obj5.ownerAuthorizationRevoked = ownerAuthorizationRevoked;
    obj5.testAppAuthorizationMissing = testAppAuthorizationMissing;
    const result2 = tmp32(tmp33[5]).previewModeAvailability(obj5);
    const items2 = [previewSupportedSurfaces, previewViews];
    memo = onSelectionChange.useMemo(
      () => conjurePreviewFrameSurfaces.builderPreviewFrameSurfaceOptions(previewSupportedSurfaces, previewViews),
      items2,
    );
    const tmp32Result13 = tmp32(tmp33[8]);
    const obj6 = { frameSurface: first1, appChannel: first2, view: first3 };
    const previewFrameTarget = tmp32Result13.resolvePreviewFrameTarget(obj6, memo, previewAppChannels, previewViews);
    frameSurface = previewFrameTarget.frameSurface;
    ({ view, appChannel } = previewFrameTarget);
    id1 = undefined;
    if (view != null) {
      id1 = view.id;
    }
    if (id1 == null) {
      id1 = appChannel;
    }
    const items3 = [id1];
    const items4 = [applicationId, frameSurface, id1];
    const memo1 = onSelectionChange.useMemo(() => {
      let tmp2;
      if (null != id1) {
        const obj = { customId: tmp };
        tmp2 = obj;
      }
      return tmp2;
    }, items3);
    const effect1 = onSelectionChange.useEffect(() => {
      if (null != applicationId) {
        const result = conjurePreviewSurface.setConjureBuilderPreviewShownFrame(tmp, frameSurface, id1);
      }
    }, items4);
    const items5 = [applicationId, previewViews.length > 0, previewViews, previewAppChannels, memo];
    const effect2 = onSelectionChange.useEffect(() => {
      if (null != mapped) {
        if (closure_10) {
          mapped = previewViews.map((id) => id.id);
        } else {
          mapped = hasItem;
          if (hasItem.length <= 1) {
            mapped = [];
          }
        }
        closure_1 = memo.map(applicationId(previewAppChannels[8]).previewFrameLaunchType);
        let tmp5 = !closure_10;
        if (!closure_10) {
          hasItem = 0 === mapped.length;
          if (!hasItem) {
            hasItem = memo.includes(applicationId(previewAppChannels[10]).EmbeddedSurfaceType.MAIN);
          }
          tmp5 = hasItem;
        }
        hasItem = tmp5;
        function _loop(iter) {
          const conjurePreviewFrameCustomId = conjurePreviewSurface.getConjurePreviewFrameCustomId(iter);
          if (null != conjurePreviewFrameCustomId) {
            hasItem = mapped.includes(conjurePreviewFrameCustomId);
          } else if (iter.surface.type !== EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL) {
            hasItem = !closure_10;
          }
          if (hasItem) {
            hasItem = closure_1.some((item) => item === iter.surface.type);
          }
          if (!hasItem) {
            leaveFrame.leaveFrame(iter.id);
            const tmpResult = leaveFrame;
          }
        }
        const conjureBuilderPreviewFrames = applicationId(previewAppChannels[9]).getConjureBuilderPreviewFrames(tmp);
        const iter = conjureBuilderPreviewFrames[Symbol.iterator]();
        while (iter !== undefined) {
          let _loopResult = _loop(iter.next());
          continue;
        }
        const tmp3Result = applicationId(previewAppChannels[9]);
      }
    }, items5);
    const obj7 = {
      availability: result2,
      isResolving: null != applicationId && isLoading && null == data2,
      activeMode: null,
      setMode: null,
      frameSurface: null,
      frameSurfaceOptions: null,
      setFrameSurface: null,
      appChannel: null,
      setAppChannel: null,
      view: null,
      setView: null,
      frameLaunchParams: null,
      widgetApplicationId: null,
    };
    let previewMode = null;
    if (!(null != applicationId && isLoading && null == data2)) {
      previewMode = tmp32(tmp33[5]).resolvePreviewMode(mode, result2);
      const tmp32Result14 = tmp32(tmp33[5]);
    }
    obj7.activeMode = previewMode;
    obj7.setMode = tmp5;
    obj7.frameSurface = frameSurface;
    obj7.frameSurfaceOptions = memo;
    obj7.setFrameSurface = tmp9;
    obj7.appChannel = appChannel;
    obj7.setAppChannel = tmp13;
    obj7.view = view;
    obj7.setView = tmp17;
    obj7.frameLaunchParams = memo1;
    obj7.widgetApplicationId = tmp31;
    return obj7;
  }
  const tmp32Result = applicationId(previewAppChannels[5]);
}
