// discord_app/modules/frames/native/FrameView.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import util from "../../../intl/index.native.tsx";
import actions_AlertActionCreatorsDefault from "../../../actions/native/AlertActionCreators.tsx";
import leaveFrame from "../leaveFrame.tsx";
import FramePoolManagerDefault from "FramePoolManager.tsx";
import frames_getDefaultOrientationLockState from "getDefaultOrientationLockState.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureProjectStore from "../../conjure/projects/ConjureProjectStore.tsx";
import FrameTraceGrantStore from "../timing/FrameTraceGrantStore.tsx";

require = fn;
const FrameLayoutModes = fn(5414).FrameLayoutModes;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/frames/native/FrameView.tsx");

export default function FrameView(frame) {
  frame = frame.frame;
  const iframeId = frame.iframeId;
  const presentation = frame.presentation;
  const layoutMode = presentation.layoutMode;
  let landscapeSafeAreasConfig = presentation.portraitSafeAreasConfig;
  const data = frame(layoutMode[6]).useApplication(frame.applicationId).data;
  const orientationLock = frame.data.orientationLock;
  let obj = frame(layoutMode[6]);
  items = [ConjureProjectStore];
  let stateFromStores = frame(layoutMode[7]).useStateFromStores(items, () =>
    ConjureProjectStore.isConjureProjectApplication(frame.applicationId),
  );
  if (!stateFromStores) {
    let conjureProjectId;
    if (data != null) {
      conjureProjectId = data.conjureProjectId;
    }
    stateFromStores = null != conjureProjectId;
  }
  const tmpResult = frame(layoutMode[7]);
  [tmp6, tmp7] = noop.useState(true);
  const tmp5 = _slicedToArray(noop.useState(true), 2);
  const items1 = [frame.data.proxyTicket];
  const memoOne = frame(layoutMode[8]).useMemoOne(() => grant.getGrant(), items1);
  const items2 = [layoutMode, ,];
  ({ applicationId: arr3[1], id: arr3[2] } = frame);
  const layoutEffect = noop.useLayoutEffect(() => {
    DispatcherDefault.dispatch({
      type: "FRAME_UPDATE_LAYOUT_MODE",
      layoutMode,
      applicationId: frame.applicationId,
      frameId: frame.id,
    });
  }, items2);
  const items3 = [frame.id];
  const items4 = [frame.id];
  const callback = noop.useCallback(() => {
    leaveFrame.leaveFrame(frame.id);
  }, items3);
  const callback1 = noop.useCallback(
    (application, arg1) => frames_getDefaultOrientationLockState.setOrientationLockState(frame.id, application, arg1),
    items4,
  );
  const tmpResult4 = frame(layoutMode[8]);
  const baseActivityView = frame(layoutMode[12]).useBaseActivityView({
    orientationLockState: orientationLock,
    showLoadingIndicator: tmp6,
    setShowLoadingStateForLockingOrientation: tmp7,
    application: data,
    setOrientationLockState: callback1,
  });
  ({ isResetting, isLandscape } = baseActivityView);
  const obj2 = { showLoadingIndicator: tmp6, isResetting, children: null };
  let obj3 = {
    onActivityCrash: frame.onActivityCrash,
    applicationId: frame.applicationId,
    iframeId,
    onDisallowedNavigation() {
      leaveFrame.leaveFrame(frame.id);
      const obj3 = { body: null, confirmText: null };
      const intl = util.intl;
      obj3.body = intl.string(util.t.tYBBWz);
      const intl2 = util.intl;
      obj3.confirmText = intl2.string(util.t.BddRzS);
      actions_AlertActionCreatorsDefault.show(obj3);
    },
    onInvalidUrl() {
      return leaveFrame.leaveFrame(frame.id);
    },
    activityUrl: frame.data.url,
    contextSource: null,
    queryParams: null,
    onPageLoaded: null,
    onLoadError: null,
    onLoadEnd: null,
    allowPopups: null,
    referrerPolicy: "origin",
    isPipOrGridMode: null,
    safeAreasConfig: null,
    ignoreSilentHardwareSwitch: null,
  };
  const obj4 = { type: null, frameId: null };
  const tmpResult5 = frame(layoutMode[12]);
  obj4.type = frame(layoutMode[16]).EmbeddedContextSourceType.FRAME;
  obj4.frameId = frame.id;
  obj3.contextSource = obj4;
  const tmp14 = iframeId(layoutMode[13]);
  obj3.queryParams = iframeId(layoutMode[17])(frame, frame(layoutMode[18]).ActivityPlatform.MOBILE, undefined, memoOne);
  obj3.onPageLoaded = function onPageLoaded() {
    return DispatcherDefault.dispatch({ type: "FRAME_PAGE_LOADED", frameId: frame.id, iframeId });
  };
  obj3.onLoadError = callback;
  obj3.onLoadEnd = function onLoadEnd() {
    return FramePoolManagerDefault.setWebViewLoaded(frame.id, iframeId);
  };
  const tmp15 = iframeId(layoutMode[17]);
  obj3.allowPopups = frame(layoutMode[20]).allowPopups(data);
  obj3.isPipOrGridMode = layoutMode === FrameLayoutModes.PIP;
  if (isLandscape) {
    landscapeSafeAreasConfig = presentation.landscapeSafeAreasConfig;
  }
  obj3.safeAreasConfig = landscapeSafeAreasConfig;
  obj3.ignoreSilentHardwareSwitch = !stateFromStores;
  obj2.children = (
    <tmp14
      onActivityCrash={frame.onActivityCrash}
      applicationId={frame.applicationId}
      iframeId={iframeId}
      onDisallowedNavigation={function onDisallowedNavigation() {
        leaveFrame.leaveFrame(frame.id);
        const obj3 = { body: null, confirmText: null };
        const intl = util.intl;
        obj3.body = intl.string(util.t.tYBBWz);
        const intl2 = util.intl;
        obj3.confirmText = intl2.string(util.t.BddRzS);
        actions_AlertActionCreatorsDefault.show(obj3);
      }}
      onInvalidUrl={function onInvalidUrl() {
        return leaveFrame.leaveFrame(frame.id);
      }}
      activityUrl={frame.data.url}
      contextSource={null}
      queryParams={null}
      onPageLoaded={null}
      onLoadError={null}
      onLoadEnd={null}
      allowPopups={null}
      referrerPolicy="origin"
      isPipOrGridMode={null}
      safeAreasConfig={null}
      ignoreSilentHardwareSwitch={null}
    />
  );
  return jsx(frame(layoutMode[12]).BaseActivityView, { showLoadingIndicator: tmp6, isResetting, children: null });
}
