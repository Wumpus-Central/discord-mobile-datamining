// discord_app/modules/activities/panel/native/pip/getActivityContainerPIPStylesSpec.tsx
import EmbeddedActivityOrientationLockState from "../../../../../../discord_common/js/shared/shared-constants/EmbeddedActivityOrientationLockState.tsx";
import ActivityPanelConstants from "../../ActivityPanelConstants.tsx";
import roundToNearestPixelDefault from "../../../../voice_panel/native/utils/roundToNearestPixel.tsx";
import size from "../../../../../../_runtime/metro/00002__.js";

const items = [
  {
    code: "(function getActivityContainerPipStylesSpec_getActivityContainerPIPStylesSpecTsx1({pipWidth:pipWidth,pipHeight:pipHeight,pipOrientationLockState:pipOrientationLockState,isLandscape:isLandscape}){let[ORIENTATION_LOCK_UNLOCKED,ORIENTATION_LOCK_PORTRAIT,LANDSCAPE_ACTIVITY_ASPECT_RATIO,roundToNearestPixel]=this.__closure;const nonNullPipOrientationLockState=pipOrientationLockState!==null&&pipOrientationLockState!==void 0?pipOrientationLockState:ORIENTATION_LOCK_UNLOCKED;const shouldUsePortraitAspectRatio=nonNullPipOrientationLockState===ORIENTATION_LOCK_PORTRAIT||nonNullPipOrientationLockState===ORIENTATION_LOCK_UNLOCKED&&!isLandscape;let width=pipWidth;let height=pipHeight;let shouldHorizontallyCenter=false;let shouldVerticallyCenter=false;let marginLeft=0;let marginTop=0;if(shouldUsePortraitAspectRatio){width=pipWidth;height=width*LANDSCAPE_ACTIVITY_ASPECT_RATIO;shouldVerticallyCenter=true;marginTop=roundToNearestPixel(height/2)*-1;}else{height=pipHeight;width=height*LANDSCAPE_ACTIVITY_ASPECT_RATIO;shouldHorizontallyCenter=true;marginLeft=roundToNearestPixel(width/2)*-1;}return{width:width,height:height,shouldHorizontallyCenter:shouldHorizontallyCenter,shouldVerticallyCenter:shouldVerticallyCenter,marginLeft:marginLeft,marginTop:marginTop};})",
  },
  EmbeddedActivityOrientationLockState.EmbeddedActivityOrientationLockState.UNLOCKED,
  EmbeddedActivityOrientationLockState.EmbeddedActivityOrientationLockState.PORTRAIT,
  ActivityPanelConstants.LANDSCAPE_ACTIVITY_ASPECT_RATIO,
  roundToNearestPixelDefault,
];
let c0;
let c1;
let c2;
let c3;
[tmp2, tmp3, tmp4, tmp5, tmp6] = items;
function getActivityContainerPipStylesSpec(isLandscape) {
  ({ pipWidth, pipHeight, pipOrientationLockState } = isLandscape);
  if (pipOrientationLockState == null) {
    pipOrientationLockState = c0;
  }
  if (pipOrientationLockState === c1) {
    const result = pipWidth * c2;
    let marginTop = -1 * _undefined(result / 2);
    let marginLeft = 0;
    let shouldVerticallyCenter = true;
    let shouldHorizontallyCenter = false;
    const height = result;
    let width = pipWidth;
  } else {
    width = height * c2;
    marginLeft = -1 * _undefined(width / 2);
    marginTop = 0;
    shouldVerticallyCenter = false;
    shouldHorizontallyCenter = true;
  }
  return { width, height, shouldHorizontallyCenter, shouldVerticallyCenter, marginLeft, marginTop };
}
const items1 = [tmp3, tmp4, tmp5, tmp6];
getActivityContainerPipStylesSpec.__closure = items1;
getActivityContainerPipStylesSpec.__workletHash = 1160356724306;
getActivityContainerPipStylesSpec.__initData = tmp2;
let result = size.fileFinishedImporting("modules/activities/panel/native/pip/getActivityContainerPIPStylesSpec.tsx");

export default getActivityContainerPipStylesSpec;
