// discord_app/modules/voice_panel/native/pip/usePIPAvoidanceSpecs.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1660 from "../../../../../_runtime/metro/01660__.js";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import cheapWorkletShallowEqual from "../../../reanimated/native/cheapWorkletShallowEqual.tsx";
import VoicePanelControlsConstants from "../controls/VoicePanelControlsConstants.tsx";
import VoicePanelConstants from "../../VoicePanelConstants.tsx";
import MorphablePanelConstants from "../../../panels/morphable/native/MorphablePanelConstants.tsx";
import updateSharedValueIfChangedDefault from "../../../reanimated/utils/updateSharedValueIfChanged.native.tsx";
import calculateVoicePanelHeaderSpecsDefault from "../header/calculateVoicePanelHeaderSpecs.tsx";
import useAnimatedKeyboardHeightDefault from "../../../keyboard/native/useAnimatedKeyboardHeight.tsx";
import getPIPBottomOffsetForPIPModeDefault from "../../../panels/morphable/native/getPIPBottomOffsetForPIPMode.tsx";
import useScreenNameSharedValueDefault from "../../../panels/morphable/native/useScreenNameSharedValue.tsx";
import getAdjustedBottomOffsetsDefault from "../../../panels/morphable/native/getAdjustedBottomOffsets.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const VoicePanelModes = VoicePanelConstants.VoicePanelModes;
const VoicePanelControlsModes = VoicePanelControlsConstants.VoicePanelControlsModes;
const PIP_WINDOW_OFFSET = MorphablePanelConstants.PIP_WINDOW_OFFSET;
let closure_6 = {
  code: "(function usePIPAvoidanceSpecsTsx1(){let[mode,controlsSpecs,keyboardHeight,safeArea,screenName,dockHeight]=this.__closure;return{mode:mode.get(),controlsSpecs:controlsSpecs.get(),keyboardHeight:keyboardHeight.get(),safeArea:safeArea.get(),screenName:screenName.get(),dockHeight:dockHeight.get()};})",
};
let closure_7 = {
  code: "(function usePIPAvoidanceSpecsTsx2(props,previous){let[cheapWorkletShallowEqual,workletVoicePanelModesPip,workletVoicePanelModesPanel,workletVoicePanelControlsModesDrawer,DEFAULT_CHANNEL_INPUT_HEIGHT,PIP_WINDOW_OFFSET,getPIPBottomOffsetForPIPMode,getAdjustedBottomOffsets,workletVoicePanelControlsModesFloatingDefault,VoicePanelModes,calculateVoicePanelHeaderSpecs,edgeGutter,updateSharedValueIfChanged,pipAvoidanceSpecs]=this.__closure;if(cheapWorkletShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const{mode:mode,controlsSpecs:controlsSpecs,keyboardHeight:keyboardHeight,safeArea:safeArea,screenName:screenName,dockHeight:dockHeight}=props;const screenBottomOffset=function(){if(mode!==workletVoicePanelModesPip){if(mode===workletVoicePanelModesPanel&&controlsSpecs.mode===workletVoicePanelControlsModesDrawer){return DEFAULT_CHANNEL_INPUT_HEIGHT+PIP_WINDOW_OFFSET;}return 0;}return getPIPBottomOffsetForPIPMode(screenName);}();let{bottomOffset:bottomOffset}=getAdjustedBottomOffsets({screenBottomOffset:screenBottomOffset,safeAreaBottom:safeArea.bottom,keyboardHeight:keyboardHeight});if(keyboardHeight<=0&&mode===workletVoicePanelModesPanel&&controlsSpecs.mode===workletVoicePanelControlsModesFloatingDefault){bottomOffset+=controlsSpecs.height+PIP_WINDOW_OFFSET;}if(mode===VoicePanelModes.PIP){bottomOffset+=dockHeight;}const{height:headerHeight}=calculateVoicePanelHeaderSpecs(safeArea,edgeGutter);updateSharedValueIfChanged(pipAvoidanceSpecs,{top:mode===workletVoicePanelModesPanel&&controlsSpecs.mode===workletVoicePanelControlsModesFloatingDefault?headerHeight:0,bottom:bottomOffset});})",
};
const result = size.fileFinishedImporting("modules/voice_panel/native/pip/usePIPAvoidanceSpecs.tsx");

export default function usePIPAvoidanceSpecs(arg0) {
  ({ mode, controlsSpecs, safeArea, dockHeight } = arg0);
  const sharedValue = _mod1660.useSharedValue({ top: 0, bottom: 0 });
  const tmp5 = useAnimatedKeyboardHeightDefault();
  let tmp6 = useScreenNameSharedValueDefault();
  const token = useToken.useToken(nativeDefault.modules.mobile.VOICE_PANEL_GUTTER);
  ({ PANEL, PIP } = VoicePanelModes);
  ({ DRAWER, FLOATING_DEFAULT } = VoicePanelControlsModes);
  items = [_undefined7, mode, controlsSpecs, tmp5, safeArea, tmp6, dockHeight];
  [tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15] = items;
  function usePIPAvoidanceSpecsTsx1() {
    return {
      mode: _undefined.get(),
      controlsSpecs: _undefined2.get(),
      keyboardHeight: _undefined3.get(),
      safeArea: _undefined4.get(),
      screenName: _undefined5.get(),
      dockHeight: _undefined6.get(),
    };
  }
  const items1 = [tmp10, tmp11, tmp12, tmp13, tmp14, tmp15];
  usePIPAvoidanceSpecsTsx1.__closure = items1;
  usePIPAvoidanceSpecsTsx1.__workletHash = 12057246335004;
  usePIPAvoidanceSpecsTsx1.__initData = tmp9;
  const items2 = [
    _undefined8,
    cheapWorkletShallowEqual.cheapWorkletShallowEqual,
    PIP,
    PANEL,
    DRAWER,
    60,
    PIP_WINDOW_OFFSET,
    getPIPBottomOffsetForPIPModeDefault,
    getAdjustedBottomOffsetsDefault,
    FLOATING_DEFAULT,
    VoicePanelModes,
    calculateVoicePanelHeaderSpecsDefault,
    token,
    updateSharedValueIfChangedDefault,
    sharedValue,
  ];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  c11 = undefined;
  c12 = undefined;
  c13 = undefined;
  [tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30] = items2;
  function usePIPAvoidanceSpecsTsx2(dockHeight, arg1) {
    if (!_undefined(dockHeight, tmp)) {
      ({ mode, controlsSpecs, keyboardHeight, safeArea } = dockHeight);
      if (mode !== c1) {
        let num = 0;
        if (mode === c2) {
          num = 0;
          if (controlsSpecs.mode === c3) {
            num = c4 + c5;
          }
        }
        let tmp6 = num;
      } else {
        tmp6 = _undefined7(tmp3);
      }
      const obj = { screenBottomOffset: tmp6, safeAreaBottom: safeArea.bottom, keyboardHeight };
      const bottomOffset = _undefined8(obj).bottomOffset;
      let tmp12 = keyboardHeight <= 0;
      if (tmp12) {
        tmp12 = mode === c2;
      }
      if (tmp12) {
        tmp12 = controlsSpecs.mode === c8;
      }
      let sum = bottomOffset;
      if (tmp12) {
        sum = bottomOffset + (controlsSpecs.height + c5);
      }
      let sum1 = sum;
      if (mode === _undefined9.PIP) {
        sum1 = sum + dockHeight.dockHeight;
      }
      let num3 = 0;
      if (mode === c2) {
        num3 = 0;
        if (controlsSpecs.mode === c8) {
          num3 = tmp21;
        }
      }
      const rect = { top: num3, bottom: sum1 };
      _undefined2(c13, rect);
    }
    tmp = arg1;
  }
  const items3 = [tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30];
  usePIPAvoidanceSpecsTsx2.__closure = items3;
  usePIPAvoidanceSpecsTsx2.__workletHash = 10558244438621;
  usePIPAvoidanceSpecsTsx2.__initData = tmp16;
  const animatedReaction = _mod1660.useAnimatedReaction(usePIPAvoidanceSpecsTsx1, usePIPAvoidanceSpecsTsx2);
  return sharedValue;
}
