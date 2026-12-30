// discord_app/modules/conjure/preview/useConjurePreviewMode.tsx
import EmbeddedSurfaceType from "../../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import conjurePreviewSurface from "conjurePreviewSurface.tsx";
import conjurePreviewFrameSurfaces from "conjurePreviewFrameSurfaces.tsx";
import conjurePreviewTargets from "conjurePreviewTargets.tsx";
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
    previewAppChannels = previewSurfaceOrderReady;
  }
  let previewViews = applicationId.previewViews;
  if (previewViews === undefined) {
    previewViews = mode;
  }
  ({ previewSurfaceOrderReady, initialSelection, onSelectionChange } = applicationId);
  previewSurfaceOrderReady = undefined;
  mode = undefined;
  let first1;
  let first2;
  let first3;
  closure_12 = undefined;
  let result2;
  let memo;
  let order;
  let memo1;
  let frameSurface;
  let id1;
  if (previewSurfaceOrderReady == null) {
    previewSurfaceOrderReady = null != order;
  }
  mode = undefined;
  if (initialSelection != null) {
    mode = initialSelection.mode;
  }
  if (mode == null) {
    mode = null;
  }
  const tmp3 = previewViews(order.useState(mode), 2);
  mode = tmp3[0];
  let frameSurface1;
  if (initialSelection != null) {
    frameSurface1 = initialSelection.frameSurface;
  }
  if (frameSurface1 == null) {
    frameSurface1 = null;
  }
  const tmp2Result = previewViews(order.useState(frameSurface1), 2);
  first1 = tmp2Result[0];
  let appChannel1;
  if (initialSelection != null) {
    appChannel1 = initialSelection.appChannel;
  }
  if (appChannel1 == null) {
    appChannel1 = null;
  }
  const tmp2Result5 = previewViews(order.useState(appChannel1), 2);
  first2 = tmp2Result5[0];
  let view1;
  if (initialSelection != null) {
    view1 = initialSelection.view;
  }
  if (view1 == null) {
    view1 = null;
  }
  const tmp2Result6 = previewViews(order.useState(view1), 2);
  first3 = tmp2Result6[0];
  [tmp19, tmp20] = previewViews(order.useState(applicationId), 2);
  const tmp2Result7 = previewViews(order.useState(applicationId), 2);
  [tmp22, tmp23] = previewViews(
    order.useState(() => ({ appId: applicationId, order, settled: previewSurfaceOrderReady })),
    2,
  );
  if (tmp19 !== applicationId) {
    tmp20(applicationId);
    const obj2 = { appId: applicationId, order, settled: previewSurfaceOrderReady };
    tmp23(obj2);
    if (null != tmp19) {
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
  } else {
    let settled = tmp22.settled;
    if (!settled) {
      let tmp24 = !previewSurfaceOrderReady;
      if (!previewSurfaceOrderReady) {
        tmp24 = order === tmp22.order;
      }
      settled = tmp24;
    }
    if (!settled) {
      const obj3 = { appId: applicationId, order, settled: previewSurfaceOrderReady };
      tmp23(obj3);
    }
  }
  order.useRef(onSelectionChange);
  const layoutEffect = obj.useLayoutEffect(() => {
    closure_11.current = onSelectionChange;
  });
  items = [mode, first1, first2, first3];
  const effect = obj.useEffect(() => {
    const current = ref.current;
    if (current != null) {
      const obj = { mode, frameSurface: first1, appChannel: first2, view: first3 };
      current(obj);
    }
  }, items);
  let tmp38 = null;
  if (null != previewApplicationId) {
    tmp38 = null;
    if (previewApplicationId === applicationId) {
      tmp38 = previewApplicationId;
    }
  }
  const tmp2Result8 = previewViews(
    order.useState(() => ({ appId: applicationId, order, settled: previewSurfaceOrderReady })),
    2,
  );
  const items1 = [onSelectionChange];
  const stateFromStores = applicationId(previewAppChannels[3]).useStateFromStores(items1, () =>
    onSelectionChange.getId(),
  );
  const obj4 = applicationId(previewAppChannels[3]);
  const tmp43 = tmp38;
  const applicationWidgetConfig = previewSupportedSurfaces(previewAppChannels[4])(
    stateFromStores,
    tmp43,
  ).applicationWidgetConfig;
  let surfaces;
  if (applicationWidgetConfig != null) {
    surfaces = applicationWidgetConfig.surfaces;
  }
  const tmp42 = previewSupportedSurfaces(previewAppChannels[4]);
  let result = applicationId(previewAppChannels[5]).profileSurfaceAvailability(surfaces);
  if (null == tmp38) {
    const data = tmp39(tmp40[6]).useApplication(previewApplicationId).data;
    let tmp49 = null != previewApplicationId;
    if (tmp49) {
      let id;
      if (data != null) {
        const bot = data.bot;
        if (bot != null) {
          id = bot.id;
        }
      }
      tmp49 = null != id;
    }
    const tmp39Result8 = tmp39(tmp40[6]);
    const application = tmp39(tmp40[6]).useApplication(applicationId);
    ({ data: data2, isLoading } = application);
    if (!declaredActivity) {
      declaredActivity = tmp39(tmp40[7]).canLaunchContextlessFrame(data2);
      const tmp39Result10 = tmp39(tmp40[7]);
    }
    const tmp39Result9 = tmp39(tmp40[6]);
    const obj5 = { legacy: null, widgetResolvable: null, botDmResolvable: null };
    const obj6 = { hasFrame: declaredActivity, hasProfileWidget: tmp46, hasBotDm: tmp49 };
    obj5.legacy = obj6;
    obj5.widgetResolvable = null != tmp38;
    obj5.botDmResolvable = tmp49;
    const result1 = tmp39(tmp40[5]).previewCapabilitiesFromSurfaces(previewSupportedSurfaces, obj5);
    closure_12 = tmp55;
    const tmp39Result11 = tmp39(tmp40[5]);
    const obj7 = { installScope };
    let merged = Object.assign(result1);
    obj7.hasFrame = result1.hasFrame || previewViews.length > 0;
    obj7.hasOverlay = flag2;
    obj7.ownerAuthorizationRevoked = ownerAuthorizationRevoked;
    obj7.testAppAuthorizationMissing = testAppAuthorizationMissing;
    result2 = tmp39(tmp40[5]).previewModeAvailability(obj7);
    const items2 = [previewSupportedSurfaces, previewViews];
    memo = obj.useMemo(
      () => conjurePreviewFrameSurfaces.builderPreviewFrameSurfaceOptions(previewSupportedSurfaces, previewViews),
      items2,
    );
    if (tmp22.appId === applicationId) {
      order = tmp22.order;
    }
    const items3 = [result2.modes, memo, previewAppChannels, previewViews, order];
    memo1 = obj.useMemo(() => {
      const obj = conjurePreviewTargets;
      return obj.orderPreviewTargets(
        conjurePreviewTargets.previewTargets(result2.modes, memo, previewAppChannels, previewViews),
        order,
      );
    }, items3);
    const items4 = [result2, memo1];
    const memo2 = obj.useMemo(() => {
      const obj = {};
      const merged = Object.assign(result2);
      const first = memo1[0];
      mode = undefined;
      if (first != null) {
        mode = first.mode;
      }
      if (mode == null) {
        mode = result2.defaultMode;
      }
      obj.defaultMode = mode;
      return obj;
    }, items4);
    const items5 = [memo1];
    const memo3 = obj.useMemo(() => conjurePreviewTargets.firstFramePreviewTarget(memo1), items5);
    const tmp39Result13 = tmp39(tmp40[8]);
    const obj8 = { frameSurface: first1, appChannel: first2, view: first3 };
    const previewFrameTarget = tmp39Result13.resolvePreviewFrameTarget(
      obj8,
      memo,
      previewAppChannels,
      previewViews,
      memo3,
    );
    frameSurface = previewFrameTarget.frameSurface;
    ({ view, appChannel } = previewFrameTarget);
    id1 = undefined;
    if (view != null) {
      id1 = view.id;
    }
    if (id1 == null) {
      id1 = appChannel;
    }
    const items6 = [id1];
    const items7 = [applicationId, frameSurface, id1];
    const memo4 = obj.useMemo(() => {
      let tmp2;
      if (null != id1) {
        const obj = { customId: tmp };
        tmp2 = obj;
      }
      return tmp2;
    }, items6);
    const effect1 = obj.useEffect(() => {
      if (null != applicationId) {
        const result = conjurePreviewSurface.setConjureBuilderPreviewShownFrame(tmp, frameSurface, id1);
      }
    }, items7);
    const items8 = [applicationId, previewViews.length > 0, previewViews, previewAppChannels, memo];
    const effect2 = obj.useEffect(() => {
      if (null != mapped) {
        if (closure_12) {
          mapped = previewViews.map((id) => id.id);
        } else {
          mapped = hasItem;
          if (hasItem.length <= 1) {
            mapped = [];
          }
        }
        closure_1 = memo.map(applicationId(previewAppChannels[8]).previewFrameLaunchType);
        let tmp5 = !closure_12;
        if (!closure_12) {
          hasItem = 0 === mapped.length;
          if (!hasItem) {
            hasItem = memo.includes(applicationId(previewAppChannels[11]).EmbeddedSurfaceType.MAIN);
          }
          tmp5 = hasItem;
        }
        hasItem = tmp5;
        function _loop(iter) {
          const conjurePreviewFrameCustomId = conjurePreviewSurface.getConjurePreviewFrameCustomId(iter);
          if (null != conjurePreviewFrameCustomId) {
            hasItem = mapped.includes(conjurePreviewFrameCustomId);
          } else if (iter.surface.type !== EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL) {
            hasItem = !closure_12;
          }
          if (hasItem) {
            hasItem = closure_1.some((item) => item === iter.surface.type);
          }
          if (!hasItem) {
            leaveFrame.leaveFrame(iter.id);
            const tmpResult = leaveFrame;
          }
        }
        const conjureBuilderPreviewFrames = applicationId(previewAppChannels[10]).getConjureBuilderPreviewFrames(tmp);
        const iter = conjureBuilderPreviewFrames[Symbol.iterator]();
        while (iter !== undefined) {
          let _loopResult = _loop(iter.next());
          continue;
        }
        const tmp3Result = applicationId(previewAppChannels[10]);
      }
    }, items8);
    const obj9 = {
      availability: memo2,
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
      previewMode = tmp39(tmp40[5]).resolvePreviewMode(mode, memo2);
      const tmp39Result14 = tmp39(tmp40[5]);
    }
    obj9.activeMode = previewMode;
    obj9.setMode = tmp5;
    obj9.frameSurface = frameSurface;
    obj9.frameSurfaceOptions = memo;
    obj9.setFrameSurface = tmp9;
    obj9.appChannel = appChannel;
    obj9.setAppChannel = tmp13;
    obj9.view = view;
    obj9.setView = tmp17;
    obj9.frameLaunchParams = memo4;
    obj9.widgetApplicationId = tmp38;
    return obj9;
  }
  const tmp39Result = applicationId(previewAppChannels[5]);
}
