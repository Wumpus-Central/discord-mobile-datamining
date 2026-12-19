// discord_app/modules/voice_panel/native/pip/VoicePanelSecondaryPIPContent.tsx
import VoicePanelStateContextDefault from "../VoicePanelStateContext.tsx";
import roundToNearestPixelDefault from "../utils/roundToNearestPixel.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import EmbeddedActivitiesStore from "../../../activities/EmbeddedActivitiesStore.tsx";
import FramesStore from "../../../frames/FramesStore.tsx";
import ChannelStore from "../../../../stores/ChannelStore.tsx";

const require = globalThis.__r;

const _modDef1661 = tmp(1661);
const isVoiceEmbeddedActivityDefault = tmp(11072);
const FrameRenderTargetDefault = tmp(12676);
const EmbeddedActivityViewDefault = tmp(14563);
const getActivityContainerPIPStylesSpecDefault = tmp(20288);
const require = fn;
const ActivityPanelModes = fn(5483).ActivityPanelModes;
const FramesConstants = fn(5481);
({
  asLaunched: closure_8,
  FrameLayoutModes: closure_9,
  getPipOrientationLockStateForFrame: closure_10,
} = FramesConstants);
const ActivityLayoutMode = fn(11035).ActivityLayoutMode;
const jsx = fn(21).jsx;
const createStyles = fn(5299);
let closure_13 = createStyles.createStyles({
  activityContainer: { flex: 1 },
  wrapper: { position: "absolute", left: "50%", top: "50%" },
});
let closure_14 = {
  code: "(function VoicePanelSecondaryPIPContentTsx1(){let[workletPipStateScale,workletPipStateWidth,workletPipStateHeight,roundToNearestPixel]=this.__closure;const scale=workletPipStateScale.get();const width=workletPipStateWidth*scale;const height=workletPipStateHeight*scale;return{width:width,height:height,marginLeft:roundToNearestPixel(width/2)*-1,marginTop:roundToNearestPixel(height/2)*-1};})",
};
let closure_15 = {
  code: "(function VoicePanelSecondaryPIPContentTsx2(){let[workletPipStateScale,getActivityContainerPipStylesSpec,workletPipStateWidth,workletPipStateHeight,activePipOrientationLockState,windowDimensions]=this.__closure;const scale=workletPipStateScale.get();const{width:width,height:height,shouldVerticallyCenter:shouldVerticallyCenter,shouldHorizontallyCenter:shouldHorizontallyCenter,marginLeft:marginLeft,marginTop:marginTop}=getActivityContainerPipStylesSpec({pipWidth:workletPipStateWidth*scale,pipHeight:workletPipStateHeight*scale,pipOrientationLockState:activePipOrientationLockState,isLandscape:windowDimensions.get().landscape});return{width:width,height:height,left:shouldHorizontallyCenter?'50%':'0%',top:shouldVerticallyCenter?'50%':'0%',marginLeft:marginLeft,marginTop:marginTop};})",
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/voice_panel/native/pip/VoicePanelSecondaryPIPContent.tsx");

export default function VoicePanelSecondaryPIPContent() {
  let obj = dependencyMap;
  const pIPState = require("VoicePanelPIPStateContext").usePIPState();
  const tmp4 = closure_13();
  let obj2 = require("VoicePanelPIPStateContext");
  items = [c4];
  const stateFromStoresObject = require("initialize").useStateFromStoresObject(items, () => {
    const connectedActivityLocation = pipOrientationLockState.getConnectedActivityLocation();
    const selfEmbeddedActivityForLocation =
      pipOrientationLockState.getSelfEmbeddedActivityForLocation(connectedActivityLocation);
    let applicationId;
    if (selfEmbeddedActivityForLocation != null) {
      applicationId = selfEmbeddedActivityForLocation.applicationId;
    }
    const obj2 = {
      connectedEmbeddedActivityChannelId: _undefined(_undefined3[12]).getEmbeddedActivityLocationChannelId(
        connectedActivityLocation,
      ),
      connectedEmbeddedActivity: selfEmbeddedActivityForLocation,
      pipOrientationLockState: null,
      panelMode: null,
    };
    let pipOrientationLockStateForApp;
    if (null != applicationId) {
      pipOrientationLockStateForApp = pipOrientationLockState.getPipOrientationLockStateForApp(applicationId);
    }
    obj2.pipOrientationLockState = pipOrientationLockStateForApp;
    obj2.panelMode = pipOrientationLockState.getActivityPanelMode();
    return obj2;
  });
  const connectedEmbeddedActivityChannelId = stateFromStoresObject.connectedEmbeddedActivityChannelId;
  _require = connectedEmbeddedActivityChannelId;
  ({ pipOrientationLockState, connectedEmbeddedActivity, panelMode } = stateFromStoresObject);
  const obj3 = require("initialize");
  const items1 = [c5];
  const stateFromStoresObject1 = require("initialize").useStateFromStoresObject(items1, () => {
    const tmp = closure_1_8(_undefined5.getMainFrame());
    let id;
    if (tmp != null) {
      id = tmp.id;
    }
    const obj = { mainFrameId: id, framePanelMode: null, framePipOrientationLockState: null };
    let activityPanelMode;
    if (tmp != null) {
      activityPanelMode = tmp.data.activityPanelMode;
    }
    if (activityPanelMode == null) {
      activityPanelMode = constants.DISCONNECTED;
    }
    obj.framePanelMode = activityPanelMode;
    obj.framePipOrientationLockState = closure_1_10(tmp);
    return obj;
  });
  ({ mainFrameId, framePanelMode, framePipOrientationLockState } = stateFromStoresObject1);
  const obj4 = require("initialize");
  const items2 = [ChannelStore];
  ({ height, scale, width } = pIPState);
  const stateFromStores = require("initialize").useStateFromStores(items2, () => ChannelStore.getChannel(c0));
  const obj5 = require("initialize");
  const items3 = [closure_14, scale, width, height, roundToNearestPixelDefault];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  [tmp8, tmp9, tmp10, tmp11, tmp12] = items3;
  class VoicePanelSecondaryPIPContentTsx1 {
    constructor() {
      value = closure_0.get();
      result = closure_1 * value;
      result1 = closure_2 * value;
      size = {
        width: result,
        height: result1,
        marginLeft: -1 * closure_3(result / 2),
        marginTop: -1 * closure_3(result1 / 2),
      };
      return size;
    }
  }
  const items4 = [tmp9, tmp10, tmp11, tmp12];
  VoicePanelSecondaryPIPContentTsx1.__closure = items4;
  VoicePanelSecondaryPIPContentTsx1.__workletHash = 9636054353245;
  VoicePanelSecondaryPIPContentTsx1.__initData = tmp8;
  let tmp14 = null != connectedEmbeddedActivity;
  const animatedStyle = require("../../../../../_runtime/metro/01661__.js").useAnimatedStyle(
    VoicePanelSecondaryPIPContentTsx1,
  );
  if (tmp14) {
    tmp14 = !isVoiceEmbeddedActivityDefault(connectedEmbeddedActivityChannelId);
  }
  if (tmp14) {
    tmp14 = panelMode === ActivityPanelModes.PIP;
  }
  let tmp16 = null != mainFrameId;
  if (tmp16) {
    tmp16 = framePanelMode === ActivityPanelModes.PIP;
  }
  if (tmp16) {
    pipOrientationLockState = framePipOrientationLockState;
  }
  const obj6 = require("../../../../../_runtime/metro/01661__.js");
  const items5 = [
    closure_15,
    scale,
    getActivityContainerPIPStylesSpecDefault,
    width,
    height,
    pipOrientationLockState,
    noop.useContext(VoicePanelStateContextDefault).windowDimensions,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c4 = undefined;
  c5 = undefined;
  [tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24] = items5;
  class VoicePanelSecondaryPIPContentTsx2 {
    constructor() {
      value = closure_0.get();
      obj = {
        pipWidth: closure_2 * value,
        pipHeight: closure_3 * value,
        pipOrientationLockState: closure_4,
        isLandscape: closure_5.get().landscape,
      };
      size = closure_1(obj);
      size1 = { width: size.width, height: size.height, left: null, top: null, marginLeft: null, marginTop: null };
      str = "0%";
      str2 = "0%";
      if (size.shouldHorizontallyCenter) {
        str2 = "50%";
      }
      size1.left = str2;
      if (size.shouldVerticallyCenter) {
        str = "50%";
      }
      size1.top = str;
      ({ marginLeft: obj2.marginLeft, marginTop: obj2.marginTop } = size);
      return size1;
    }
  }
  const items6 = [tmp19, tmp20, tmp21, tmp22, tmp23, tmp24];
  VoicePanelSecondaryPIPContentTsx2.__closure = items6;
  VoicePanelSecondaryPIPContentTsx2.__workletHash = 8463173698796;
  VoicePanelSecondaryPIPContentTsx2.__initData = tmp18;
  const animatedStyle1 = require("../../../../../_runtime/metro/01661__.js").useAnimatedStyle(
    VoicePanelSecondaryPIPContentTsx2,
  );
  if (!tmp14) {
    if (!tmp16) {
      return null;
    }
  }
  const obj7 = { style: null, pointerEvents: "none", children: null };
  const items7 = [tmp4.wrapper, animatedStyle];
  obj7.style = items7;
  let obj8 = { style: null, children: null };
  const items8 = [tmp4.activityContainer, animatedStyle1];
  obj8.style = items8;
  if (!tmp16) {
    const obj9 = { channel: stateFromStores, layoutMode: ActivityLayoutMode.PIP };
    let tmp27Result = jsx(EmbeddedActivityViewDefault, {
      channel: stateFromStores,
      layoutMode: ActivityLayoutMode.PIP,
    });
    obj8.children = tmp27Result;
    obj8 = <tmp28 {...obj8} />;
    obj7.children = obj8;
    jsx(_modDef1661.View, obj7);
  }
  const obj10 = {
    frameId: mainFrameId,
    level: require("FrameStackLevel").FrameStackLevel.AboveAppContent,
    presentation: null,
  };
  obj = { layoutMode: constants.PIP };
  obj10.presentation = obj;
  tmp27Result = (
    <tmp frameId={mainFrameId} level={require("FrameStackLevel").FrameStackLevel.AboveAppContent} presentation={null} />
  );
  const tmp2Result = require("../../../../../_runtime/metro/01661__.js");
}
