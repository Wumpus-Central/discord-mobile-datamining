// === Module 19890: FramePanelFocusedView ===

// Module 19890 (FramePanelFocusedView)
import FramesActionCreatorsDefault from "FramesActionCreators" /* 9838 */;
import FrameStackLevel from "FrameStackLevel" /* 16364 */;
import FrameRenderTargetDefault from "FrameRenderTarget" /* 19059 */;
import ConjureFrameUpdateBarDefault from "ConjureFrameUpdateBar" /* 19369 */;
import ActivityPanelFocusedView from "ActivityPanelFocusedView" /* 19871 */;
import FramePanelStateContextDefault from "FramePanelStateContext" /* 19887 */;
import FramePanelHeaderDefault from "FramePanelHeader" /* 19891 */;
import noop from "module_19" /* 19 */;
import FramesStore from "FramesStore" /* 5381 */;

require = fn;
const FramesConstants = fn(5382);
({ asLaunched: hasOwnProperty, FrameLayoutModes: closure_6 } = FramesConstants);
const ActivityPanelModes = fn(5384).ActivityPanelModes;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/frames/panel/native/FramePanelFocusedView.tsx");

export default noop.memo(function FramePanelFocusedView(transitionState) {
  transitionState = transitionState.transitionState;
  const transitionCleanUp = transitionState.transitionCleanUp;
  let stateFromStores;
  let landscapeSafeAreasConfig;
  items = [landscapeSafeAreasConfig];
  stateFromStores = transitionState(stateFromStores[5]).useStateFromStores(items, () => {
    const tmp = callback(landscapeSafeAreasConfig.getMainFrame());
    let id;
    if (tmp != null) {
      id = tmp.id;
    }
    return id;
  });
  let obj = transitionState(stateFromStores[5]);
  let obj2 = transitionState(stateFromStores[6]);
  const baseActivityPanelFocusedView = obj2.useBaseActivityPanelFocusedView({ context: transitionCleanUp(stateFromStores[7]) });
  const portraitSafeAreasConfig = baseActivityPanelFocusedView.portraitSafeAreasConfig;
  landscapeSafeAreasConfig = baseActivityPanelFocusedView.landscapeSafeAreasConfig;
  const items1 = [stateFromStores];
  const updateActivityPanelModeToPIP = portraitSafeAreasConfig.useCallback(() => {
    if (null != stateFromStores) {
      FramesActionCreatorsDefault.updateFramePanelMode(tmp, ActivityPanelModes.PIP);
    }
  }, items1);
  const items2 = [stateFromStores, landscapeSafeAreasConfig, portraitSafeAreasConfig, transitionCleanUp, transitionState, updateActivityPanelModeToPIP];
  return portraitSafeAreasConfig.useMemo(() => {
    const obj = { transitionState, transitionCleanUp, updateActivityPanelModeToPIP, hasActivity: null != stateFromStores, context: FramePanelStateContextDefault, header: jsx(FramePanelHeaderDefault, {}), children: null };
    let tmpResult = null;
    if (null != stateFromStores) {
      const obj2 = { frameId: stateFromStores, children: null };
      const obj3 = { frameId: stateFromStores, level: null, presentation: null };
      const tmp6Result = ConjureFrameUpdateBarDefault;
      obj3.level = FrameStackLevel.FrameStackLevel.AboveAppContent;
      const obj4 = { layoutMode: constants.FOCUSED, portraitSafeAreasConfig, landscapeSafeAreasConfig };
      obj3.presentation = obj4;
      obj2.children = jsx(FrameRenderTargetDefault, { frameId: stateFromStores, level: null, presentation: null });
      tmpResult = <tmp6Result frameId={stateFromStores}>{null}</tmp6Result>;
      const tmp6Result2 = FrameRenderTargetDefault;
    }
    obj.children = tmpResult;
    return jsx(ActivityPanelFocusedView.BaseActivityPanelFocusedView, { transitionState, transitionCleanUp, updateActivityPanelModeToPIP, hasActivity: null != stateFromStores, context: FramePanelStateContextDefault, header: jsx(FramePanelHeaderDefault, {}), children: null });
  }, items2);
});