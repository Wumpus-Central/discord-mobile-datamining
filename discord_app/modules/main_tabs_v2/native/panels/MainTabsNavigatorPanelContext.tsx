// discord_app/modules/main_tabs_v2/native/panels/MainTabsNavigatorPanelContext.tsx
import noop from "../../../../../_runtime/metro/00019__.js";

const items = [
  {
    code: "(function isClosedPanelSwipeTouchStart_MainTabsNavigatorPanelContextTsx1(x,y,width,closedFullSwipeZone){let[EDGE_SWIPE_WIDTH]=this.__closure;if(closedFullSwipeZone!=null&&y>=closedFullSwipeZone.minY&&y<=closedFullSwipeZone.maxY){return true;}return width>0&&x>=width-EDGE_SWIPE_WIDTH;})",
  },
  24,
];
let c0;
[tmp2, tmp3] = items;
function isClosedPanelSwipeTouchStart(arg0, arg1, arg2, minY) {
  let tmp = null != minY && arg1 >= minY.minY && arg1 <= minY.maxY;
  if (!tmp) {
    let tmp3 = arg2 > 0;
    if (tmp3) {
      tmp3 = arg0 >= arg2 - c0;
    }
    tmp = tmp3;
  }
  return tmp;
}
const items1 = [tmp3];
isClosedPanelSwipeTouchStart.__closure = items1;
isClosedPanelSwipeTouchStart.__workletHash = 770727324026;
isClosedPanelSwipeTouchStart.__initData = tmp2;
const obj = {
  gesture: null,
  disallowGesture: null,
  edgeSwipeOnly: null,
  fullSwipeZoneY: null,
  translateX: null,
  isInMainTabs: false,
  isNavigatorPanelsBesideChannelList: false,
};
const Gesture = fn(7190).Gesture;
obj.gesture = Gesture.Pan();
let ReanimatedHelperTypes = fn(7610);
obj.disallowGesture = ReanimatedHelperTypes.createFakeSharedValue(false);
ReanimatedHelperTypes = fn(7610);
obj.edgeSwipeOnly = ReanimatedHelperTypes.createFakeSharedValue(false);
ReanimatedHelperTypes = fn(7610);
obj.fullSwipeZoneY = ReanimatedHelperTypes.createFakeSharedValue(null);
ReanimatedHelperTypes = fn(7610);
obj.translateX = ReanimatedHelperTypes.createFakeSharedValue(0);
const context = noop.createContext(obj);
const context1 = noop.createContext(undefined);
const size = fn(2);
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/panels/MainTabsNavigatorPanelContext.tsx");

export default context;
export const EDGE_SWIPE_WIDTH = 24;
export { isClosedPanelSwipeTouchStart };
export const MainTabsChannelScreenStackContext = context1;
