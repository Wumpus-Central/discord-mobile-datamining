// discord_app/modules/frames/panel/native/FramePanelFocusedView.tsx
import FramesActionCreatorsDefault from "../../FramesActionCreators.native.tsx";
import FrameRenderTargetDefault from "../../native/FrameRenderTarget.tsx";
import FrameStackLevel from "../../FrameStackLevel.tsx";
import ConjureFrameUpdateBarDefault from "../../../conjure/app_channel/native/ConjureFrameUpdateBar.tsx";
import ActivityPanelFocusedView from "../../../activities/panel/native/ActivityPanelFocusedView.tsx";
import FramePanelStateContextDefault from "FramePanelStateContext.tsx";
import FramePanelHeaderDefault from "FramePanelHeader.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import FramesStore from "../../FramesStore.tsx";

require = fn;
const FramesConstants = fn(5580);
({ asLaunched: hasOwnProperty, FrameLayoutModes: closure_6 } = FramesConstants);
const ActivityPanelConstants = fn(5582);
({
  ACTIVITY_PANEL_PORTRAIT_HEADER_HEIGHT: metroImportDefault,
  ActivityPanelModes: closure_8,
  LANDSCAPE_IFRAME_HORIZONTAL_MARGIN: closure_9,
} = ActivityPanelConstants);
const jsx = fn(21).jsx;
let size = fn(2);
const result = size.fileFinishedImporting("modules/frames/panel/native/FramePanelFocusedView.tsx");

export default noop.memo(function FramePanelFocusedView(transitionState) {
  transitionState = transitionState.transitionState;
  const transitionCleanUp = transitionState.transitionCleanUp;
  let stateFromStores;
  let wrapperDimensions;
  let width;
  items = [width];
  stateFromStores = transitionState(stateFromStores[5]).useStateFromStores(items, () => {
    const tmp = height(width.getMainFrame());
    let id;
    if (tmp != null) {
      id = tmp.id;
    }
    return id;
  });
  wrapperDimensions = wrapperDimensions.useContext(transitionCleanUp(stateFromStores[6])).wrapperDimensions;
  let size = transitionCleanUp(stateFromStores[7])();
  width = size.width;
  const height = size.height;
  const top = transitionCleanUp(stateFromStores[8])().top;
  const items1 = [wrapperDimensions, width, height, top];
  const memo = wrapperDimensions.useMemo(() => {
    const size = wrapperDimensions;
    if (wrapperDimensions.isWindowLandscape) {
      const obj2 = { right: null };
      const _Math2 = Math;
      obj2.right = Math.max(0, React6 - (width - size.width) / 2);
      return obj2;
    } else {
      const obj = { top: null };
      const _Math = Math;
      obj.top = Math.max(0, metroImportDefault - (height - top - size.height) / 2);
      return obj;
    }
  }, items1);
  let obj = transitionState(stateFromStores[5]);
  let obj2 = transitionState(stateFromStores[9]);
  const baseActivityPanelFocusedView = obj2.useBaseActivityPanelFocusedView({
    context: transitionCleanUp(stateFromStores[6]),
  });
  const portraitSafeAreasConfig = baseActivityPanelFocusedView.portraitSafeAreasConfig;
  const landscapeSafeAreasConfig = baseActivityPanelFocusedView.landscapeSafeAreasConfig;
  const items2 = [stateFromStores];
  const updateActivityPanelModeToPIP = wrapperDimensions.useCallback(() => {
    if (null != stateFromStores) {
      FramesActionCreatorsDefault.updateFramePanelMode(tmp, constants2.PIP);
    }
  }, items2);
  const items3 = [
    stateFromStores,
    memo,
    landscapeSafeAreasConfig,
    portraitSafeAreasConfig,
    transitionCleanUp,
    transitionState,
    updateActivityPanelModeToPIP,
  ];
  return wrapperDimensions.useMemo(() => {
    const obj = {
      transitionState,
      transitionCleanUp,
      updateActivityPanelModeToPIP,
      hasActivity: null != stateFromStores,
      context: FramePanelStateContextDefault,
      header: jsx(FramePanelHeaderDefault, {}),
      children: null,
    };
    let tmpResult = null;
    if (null != stateFromStores) {
      const obj2 = { frameId: stateFromStores, barStyle: memo, children: null };
      const obj3 = { frameId: stateFromStores, level: null, presentation: null };
      const tmp6Result = ConjureFrameUpdateBarDefault;
      obj3.level = FrameStackLevel.FrameStackLevel.AboveAppContent;
      const obj4 = { layoutMode: constants.FOCUSED, portraitSafeAreasConfig, landscapeSafeAreasConfig };
      obj3.presentation = obj4;
      obj2.children = jsx(FrameRenderTargetDefault, { frameId: stateFromStores, level: null, presentation: null });
      tmpResult = (
        <tmp6Result frameId={stateFromStores} barStyle={memo}>
          {null}
        </tmp6Result>
      );
      const tmp6Result2 = FrameRenderTargetDefault;
    }
    obj.children = tmpResult;
    return jsx(ActivityPanelFocusedView.BaseActivityPanelFocusedView, {
      transitionState,
      transitionCleanUp,
      updateActivityPanelModeToPIP,
      hasActivity: null != stateFromStores,
      context: FramePanelStateContextDefault,
      header: jsx(FramePanelHeaderDefault, {}),
      children: null,
    });
  }, items3);
});
