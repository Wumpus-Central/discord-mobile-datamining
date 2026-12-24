// discord_app/modules/voice_panel/native/dock/useVoicePanelDockMorphState.tsx
import spring_spring from "../../../../design/animation/reanimated/spring/spring.tsx";
import VoicePanelSheetMorph from "VoicePanelSheetMorph.tsx";
import useIsDockCoveredByActivityDefault from "useIsDockCoveredByActivity.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const VoicePanelModes = fn(12117).VoicePanelModes;
const VoicePanelDockConstants = fn(12141);
({
  DOCK_PRESS_PHYSICS: hasOwnProperty,
  getDockInset: closure_6,
  getVoicePanelDockHeight: metroImportDefault,
} = VoicePanelDockConstants);
let closure_8 = {
  code: "(function useVoicePanelDockMorphStateTsx1(){let[isDockEnabled,getVoicePanelDockHeight,safeArea]=this.__closure;return isDockEnabled?getVoicePanelDockHeight(safeArea.get().bottom):0;})",
};
let closure_9 = { code: "(function useVoicePanelDockMorphStateTsx2(){let[mode]=this.__closure;return mode.get();})" };
let closure_10 = {
  code: "(function useVoicePanelDockMorphStateTsx3(current,previous){let[committedMode]=this.__closure;if(current!==previous&&committedMode.get()!=null){committedMode.set(null);}})",
};
let closure_11 = { code: "(function useVoicePanelDockMorphStateTsx4(){let[mode]=this.__closure;return mode.get();})" };
let closure_12 = {
  code: "(function useVoicePanelDockMorphStateTsx5(current,previous){let[VoicePanelModes,dismissedFromDock]=this.__closure;if(current===VoicePanelModes.DISMISSED&&previous!=null){dismissedFromDock.set(previous===VoicePanelModes.PIP);}})",
};
let closure_13 = {
  code: "(function useVoicePanelDockMorphStateTsx6(){let[connected,isHeldElsewhere,mode]=this.__closure;return{isConnected:connected.get()||isHeldElsewhere.get(),currentMode:mode.get()};})",
};
let closure_14 = {
  code: "(function useVoicePanelDockMorphStateTsx7({isConnected:isConnected,currentMode:currentMode}){let[VoicePanelModes,wasDockConnected]=this.__closure;if(currentMode!==VoicePanelModes.DISMISSED){wasDockConnected.set(isConnected||currentMode===VoicePanelModes.PIP);}})",
};
let closure_15 = {
  code: "(function useVoicePanelDockMorphStateTsx8(){let[isDockEnabled,mode,VoicePanelModes,wasDockConnected,connected,isHeldElsewhere]=this.__closure;if(!isDockEnabled)return false;return mode.get()===VoicePanelModes.DISMISSED?wasDockConnected.get():connected.get()||isHeldElsewhere.get()||mode.get()===VoicePanelModes.PIP;})",
};
let closure_16 = {
  code: "(function useVoicePanelDockMorphStateTsx9(){let[mode,VoicePanelModes,dismissedFromDock,committedMode]=this.__closure;var _committedMode$get;if(mode.get()===VoicePanelModes.DISMISSED){return dismissedFromDock.get()?1:0;}return((_committedMode$get=committedMode.get())!==null&&_committedMode$get!==void 0?_committedMode$get:mode.get())===VoicePanelModes.PIP?1:0;})",
};
let closure_17 = {
  code: "(function useVoicePanelDockMorphStateTsx10(){let[dockShapeTarget]=this.__closure;return dockShapeTarget.get()===0;})",
};
let closure_18 = {
  code: "(function useVoicePanelDockMorphStateTsx11(){let[dockPressed,wrapperOffset,mode,VoicePanelModes]=this.__closure;return dockPressed.get()||wrapperOffset.get().gestureActive&&mode.get()===VoicePanelModes.PIP;})",
};
let closure_19 = {
  code: "(function useVoicePanelDockMorphStateTsx12(){let[withSpring,isDockHeld,DOCK_PRESS_PHYSICS]=this.__closure;return withSpring(isDockHeld.get()?1:0,DOCK_PRESS_PHYSICS);})",
};
let closure_20 = {
  code: "(function useVoicePanelDockMorphStateTsx13(){let[withSpring,mode,VoicePanelModes,isDockConnected,DOCK_SPACE_SPRING_CONFIG]=this.__closure;return withSpring(mode.get()===VoicePanelModes.DISMISSED&&isDockConnected.get()?1:0,DOCK_SPACE_SPRING_CONFIG);})",
};
let closure_21 = {
  code: "(function useVoicePanelDockMorphStateTsx14(){let[withSpring,isCoveredByActivity,dockShapeTarget,DOCK_SPACE_SPRING_CONFIG]=this.__closure;return withSpring(isCoveredByActivity&&dockShapeTarget.get()===1?1:0,DOCK_SPACE_SPRING_CONFIG);})",
};
let closure_22 = {
  code: "(function useVoicePanelDockMorphStateTsx15(){let[isDockConnected,wrapperOffset,mode,VoicePanelModes,wrapperDimensions,dockHeight,heldSheetTop,clamp,dockShapeTarget,morphSkipsEntryAnimation,withSpring,SHEET_MORPH_PHYSICS]=this.__closure;if(!isDockConnected.get())return 0;const offset=wrapperOffset.get();if(offset.gestureActive&&mode.get()!==VoicePanelModes.DISMISSED){const travel=wrapperDimensions.get().drawerHeight-dockHeight.get()-heldSheetTop.get();if(travel<=0)return 0;return clamp(offset.y/travel,0,1);}const target=dockShapeTarget.get();if(morphSkipsEntryAnimation.get()){return target;}return withSpring(target,SHEET_MORPH_PHYSICS);})",
};
let closure_23 = {
  code: "(function useVoicePanelDockMorphStateTsx16(){let[morphSkipsEntryAnimation,dockMinimizeProgress,dockShapeTarget]=this.__closure;return morphSkipsEntryAnimation.get()&&dockMinimizeProgress.get()===dockShapeTarget.get();})",
};
let closure_24 = {
  code: "(function useVoicePanelDockMorphStateTsx17(settled){let[morphSkipsEntryAnimation]=this.__closure;if(settled){morphSkipsEntryAnimation.set(false);}})",
};
let closure_25 = {
  code: "(function useVoicePanelDockMorphStateTsx18(){let[heldSheetTop,dockJoinMorphOrigin,wrapperDimensions]=this.__closure;const top=heldSheetTop.get();if(dockJoinMorphOrigin.get()!=null||top<=0)return dockJoinMorphOrigin.get();const{drawerX:drawerX,drawerY:drawerY,drawerWidth:drawerWidth,drawerHeight:drawerHeight}=wrapperDimensions.get();return{x:drawerX,y:drawerY+top,width:drawerWidth,height:drawerHeight-top};})",
};
let closure_26 = {
  code: "(function useVoicePanelDockMorphStateTsx19(){let[dockJoinMorphOrigin,connected,dockMinimizeProgress,SHEET_MORPH_PHYSICS,wrapperOffset,mode,VoicePanelModes]=this.__closure;return dockJoinMorphOrigin.get()!=null&&connected.get()&&(dockMinimizeProgress.get()>=1-SHEET_MORPH_PHYSICS.restDisplacementThreshold||wrapperOffset.get().gestureActive||mode.get()===VoicePanelModes.DISMISSED);})",
};
let closure_27 = {
  code: "(function useVoicePanelDockMorphStateTsx20(done){let[dockJoinMorphOrigin]=this.__closure;if(done){dockJoinMorphOrigin.set(null);}})",
};
let closure_28 = {
  code: "(function useVoicePanelDockMorphStateTsx21(){let[wrapperOffset,mode,VoicePanelModes,isDockExpanding,dockMinimizeProgress,SHEET_MORPH_PHYSICS]=this.__closure;const{gestureActive:gestureActive}=wrapperOffset.get();return mode.get()===VoicePanelModes.DISMISSED||gestureActive&&mode.get()===VoicePanelModes.PANEL||!gestureActive&&(!isDockExpanding.get()||dockMinimizeProgress.get()<=SHEET_MORPH_PHYSICS.restDisplacementThreshold);})",
};
let closure_29 = {
  code: "(function useVoicePanelDockMorphStateTsx22(released){let[dockContentSwap,withTiming,DOCK_CONTENT_SWAP_TIMING]=this.__closure;if(released&&dockContentSwap.get()!==0){dockContentSwap.set(withTiming(0,DOCK_CONTENT_SWAP_TIMING));}})",
};
let closure_30 = {
  code: "(function useVoicePanelDockMorphStateTsx23(){let[isRemoteDrawer,dockContentSwap,isDockExpanding]=this.__closure;return isRemoteDrawer.get()&&(dockContentSwap.get()>0||isDockExpanding.get());})",
};
let closure_31 = {
  code: "(function useVoicePanelDockMorphStateTsx24(){let[getDockInset,dockPressProgress,isRemoteDrawer,dockMinimizeProgress]=this.__closure;return getDockInset(Math.max(dockPressProgress.get(),isRemoteDrawer.get()?1-dockMinimizeProgress.get():0));})",
};
let closure_32 = {
  code: "(function useVoicePanelDockMorphStateTsx25(){let[isDockConnected,dockTouched,wrapperOffset,isDockSlotEmpty,dockShapeTarget,SHEET_MORPH_PHYSICS,dockMinimizeProgress,dockPressProgress,dockContentSwap,dockJoinMorphOrigin]=this.__closure;if(!isDockConnected.get()||dockTouched.get()||wrapperOffset.get().gestureActive)return false;if(isDockSlotEmpty.get())return false;if(dockShapeTarget.get()!==1)return false;const restThreshold=SHEET_MORPH_PHYSICS.restDisplacementThreshold;return dockMinimizeProgress.get()>=1-restThreshold&&dockPressProgress.get()<=restThreshold&&dockContentSwap.get()===0&&dockJoinMorphOrigin.get()==null;})",
};
let closure_33 = {
  code: "(function useVoicePanelDockMorphStateTsx26(){let[safeArea]=this.__closure;return safeArea.get().left;})",
};
let closure_34 = {
  code: "(function useVoicePanelDockMorphStateTsx27(){let[dockSlotWidth,dockRestLeft,wrapperDimensions]=this.__closure;const slotWidth=dockSlotWidth.get();return slotWidth>0?Math.min(dockRestLeft.get()+slotWidth,wrapperDimensions.get().drawerWidth):0;})",
};
let closure_35 = {
  code: "(function useVoicePanelDockMorphStateTsx28(){let[isDockEnabled,wrapperDimensions,dockRestWidth,dockJoinMorphOrigin,dockMinimizeProgress,dockShapeTarget,dockContentSwap]=this.__closure;if(!isDockEnabled)return null;const fullWidth=wrapperDimensions.get().drawerWidth;const restWidth=dockRestWidth.get();const isMeasured=restWidth>0;const isBesideChat=isMeasured&&restWidth<fullWidth;if(dockJoinMorphOrigin.get()!=null){const progress=dockMinimizeProgress.get();const width=isBesideChat?fullWidth+(restWidth-fullWidth)*progress:fullWidth;return{width:width,isWide:!isBesideChat,isMeasured:isMeasured,follows:true};}const isWide=!isBesideChat||dockShapeTarget.get()===0||dockContentSwap.get()>0;return{width:isWide?fullWidth:restWidth,isWide:isWide,isMeasured:isMeasured,follows:false};})",
};
let closure_36 = {
  code: "(function useVoicePanelDockMorphStateTsx29(current,previous){let[dockSheetWidth,withSpring,SHEET_MORPH_PHYSICS]=this.__closure;if(current==null)return;if(previous!=null&&current.width===previous.width&&current.isWide===previous.isWide)return;const animates=!current.follows&&previous!=null&&previous.isMeasured&&current.isWide!==previous.isWide;dockSheetWidth.set(animates?withSpring(current.width,SHEET_MORPH_PHYSICS):current.width);})",
};
let closure_37 = {
  code: "(function useVoicePanelDockMorphStateTsx30(){let[wrapperDimensions,dockRestLeft,dockRestWidth,clamp,dockSheetWidth]=this.__closure;const fullWidth=wrapperDimensions.get().drawerWidth;const restLeft=dockRestLeft.get();const restWidth=dockRestWidth.get();const narrowing=fullWidth-restWidth;if(restLeft<=0||restWidth<=0||narrowing<=0)return 0;return restLeft*clamp((fullWidth-dockSheetWidth.get())/narrowing,0,1);})",
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/voice_panel/native/dock/useVoicePanelDockMorphState.tsx");

export default function useVoicePanelDockMorphState(arg0) {
  ({ isDockEnabled, mode, connected, isHeldElsewhere, isRemoteDrawer, heldSheetTop, safeArea, wrapperDimensions } =
    arg0);
  let tmp = _require;
  ({ mountsMinimized, wrapperOffset } = arg0);
  let sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue({
    gestureActive: false,
    x: 0,
    y: 0,
  });
  if (isDockEnabled) {
    sharedValue = wrapperOffset;
  }
  let obj = require("../../../../../_runtime/metro/01662__.js");
  items = [c8, isDockEnabled, c7, safeArea];
  [tmp4, tmp5, tmp6, tmp7] = items;
  function useVoicePanelDockMorphStateTsx1() {
    let num = 0;
    if (c0) {
      num = _undefined2(_undefined3.get().bottom);
    }
    return num;
  }
  const items1 = [tmp5, tmp6, tmp7];
  useVoicePanelDockMorphStateTsx1.__closure = items1;
  useVoicePanelDockMorphStateTsx1.__workletHash = 16574063931371;
  useVoicePanelDockMorphStateTsx1.__initData = tmp4;
  const derivedValue = tmp(1662).useDerivedValue(useVoicePanelDockMorphStateTsx1);
  const tmpResult = tmp(1662);
  const sharedValue1 = tmp(1662).useSharedValue(null);
  const tmpResult35 = tmp(1662);
  const items2 = [c9, mode];
  [tmp10, tmp11] = items2;
  function useVoicePanelDockMorphStateTsx2() {
    return _undefined.get();
  }
  const items3 = [tmp11];
  useVoicePanelDockMorphStateTsx2.__closure = items3;
  useVoicePanelDockMorphStateTsx2.__workletHash = 1130154786589;
  useVoicePanelDockMorphStateTsx2.__initData = tmp10;
  const items4 = [c10, sharedValue1];
  [tmp12, tmp13] = items4;
  function useVoicePanelDockMorphStateTsx3(arg0, arg1) {
    let tmp = arg0 !== arg1;
    if (tmp) {
      tmp = null != _undefined.get();
    }
    if (tmp) {
      const result = _undefined.set(null);
    }
  }
  const items5 = [tmp13];
  useVoicePanelDockMorphStateTsx3.__closure = items5;
  useVoicePanelDockMorphStateTsx3.__workletHash = 11294143921957;
  useVoicePanelDockMorphStateTsx3.__initData = tmp12;
  const animatedReaction = tmp(1662).useAnimatedReaction(
    useVoicePanelDockMorphStateTsx2,
    useVoicePanelDockMorphStateTsx3,
  );
  const tmpResult36 = tmp(1662);
  const sharedValue2 = tmp(1662).useSharedValue(false);
  const tmpResult37 = tmp(1662);
  const items6 = [c11, mode];
  [tmp16, tmp17] = items6;
  function useVoicePanelDockMorphStateTsx4() {
    return _undefined.get();
  }
  const items7 = [tmp17];
  useVoicePanelDockMorphStateTsx4.__closure = items7;
  useVoicePanelDockMorphStateTsx4.__workletHash = 6511286054171;
  useVoicePanelDockMorphStateTsx4.__initData = tmp16;
  const items8 = [closure_12, c4, sharedValue2];
  [tmp19, tmp20, tmp21] = items8;
  function useVoicePanelDockMorphStateTsx5(arg0, arg1) {
    let tmp2 = arg0 === _undefined.DISMISSED;
    if (tmp2) {
      tmp2 = null != arg1;
    }
    if (tmp2) {
      const result = _undefined2.set(arg1 === _undefined.PIP);
    }
  }
  const items9 = [tmp20, tmp21];
  useVoicePanelDockMorphStateTsx5.__closure = items9;
  useVoicePanelDockMorphStateTsx5.__workletHash = 16449264979544;
  useVoicePanelDockMorphStateTsx5.__initData = tmp19;
  const animatedReaction1 = tmp(1662).useAnimatedReaction(
    useVoicePanelDockMorphStateTsx4,
    useVoicePanelDockMorphStateTsx5,
  );
  const tmpResult38 = tmp(1662);
  const sharedValue3 = tmp(1662).useSharedValue(false);
  const tmpResult39 = tmp(1662);
  const items10 = [closure_13, connected, isHeldElsewhere, mode];
  [tmp24, tmp25, tmp26, tmp27] = items10;
  function useVoicePanelDockMorphStateTsx6() {
    value = _undefined.get();
    if (!value) {
      value = _undefined2.get();
    }
    return { isConnected: value, currentMode: _undefined3.get() };
  }
  const items11 = [tmp25, tmp26, tmp27];
  useVoicePanelDockMorphStateTsx6.__closure = items11;
  useVoicePanelDockMorphStateTsx6.__workletHash = 5399033822876;
  useVoicePanelDockMorphStateTsx6.__initData = tmp24;
  const items12 = [closure_14, c4, sharedValue3];
  [tmp28, tmp29, tmp30] = items12;
  function useVoicePanelDockMorphStateTsx7(arg0) {
    ({ isConnected, currentMode } = arg0);
    if (currentMode !== _undefined.DISMISSED) {
      if (!isConnected) {
        isConnected = currentMode === tmp.PIP;
      }
      const result = _undefined2.set(isConnected);
    }
  }
  const items13 = [tmp29, tmp30];
  useVoicePanelDockMorphStateTsx7.__closure = items13;
  useVoicePanelDockMorphStateTsx7.__workletHash = 10331916200307;
  useVoicePanelDockMorphStateTsx7.__initData = tmp28;
  const animatedReaction2 = tmp(1662).useAnimatedReaction(
    useVoicePanelDockMorphStateTsx6,
    useVoicePanelDockMorphStateTsx7,
  );
  const tmpResult40 = tmp(1662);
  const items14 = [closure_15, isDockEnabled, mode, c4, sharedValue3, connected, isHeldElsewhere];
  c4 = undefined;
  c5 = undefined;
  [tmp32, tmp33, tmp34, tmp35, tmp36, tmp37, tmp38] = items14;
  function useVoicePanelDockMorphStateTsx8() {
    if (!c0) {
      return c0;
    } else if (_undefined2.get() === _undefined3.DISMISSED) {
      value = _undefined4.get();
    } else {
      value = _undefined5.get();
      if (!value) {
        value = _undefined6.get();
      }
      if (!value) {
        value = _undefined2.get() === tmp2.PIP;
      }
    }
  }
  const items15 = [tmp33, tmp34, tmp35, tmp36, tmp37, tmp38];
  useVoicePanelDockMorphStateTsx8.__closure = items15;
  useVoicePanelDockMorphStateTsx8.__workletHash = 483905490972;
  useVoicePanelDockMorphStateTsx8.__initData = tmp32;
  const derivedValue1 = tmp(1662).useDerivedValue(useVoicePanelDockMorphStateTsx8);
  const tmpResult41 = tmp(1662);
  const items16 = [closure_16, mode, c4, sharedValue2, sharedValue1];
  noop = undefined;
  [tmp40, tmp41, tmp42, tmp43, tmp44] = items16;
  function useVoicePanelDockMorphStateTsx9() {
    if (_undefined.get() === _undefined2.DISMISSED) {
      let num2 = 0;
      if (_undefined3.get()) {
        num2 = 1;
      }
      let num = num2;
    } else {
      value = _undefined4.get();
      if (value == null) {
        value = _undefined.get();
      }
      num = 0;
      if (value === tmp.PIP) {
        num = 1;
      }
    }
    return num;
  }
  const items17 = [tmp41, tmp42, tmp43, tmp44];
  useVoicePanelDockMorphStateTsx9.__closure = items17;
  useVoicePanelDockMorphStateTsx9.__workletHash = 11998655504610;
  useVoicePanelDockMorphStateTsx9.__initData = tmp40;
  const derivedValue2 = tmp(1662).useDerivedValue(useVoicePanelDockMorphStateTsx9);
  const tmpResult42 = tmp(1662);
  const items18 = [closure_17, derivedValue2];
  [tmp46, tmp47] = items18;
  function useVoicePanelDockMorphStateTsx10() {
    return 0 === _undefined.get();
  }
  const items19 = [tmp47];
  useVoicePanelDockMorphStateTsx10.__closure = items19;
  useVoicePanelDockMorphStateTsx10.__workletHash = 9313360300259;
  useVoicePanelDockMorphStateTsx10.__initData = tmp46;
  const derivedValue3 = tmp(1662).useDerivedValue(useVoicePanelDockMorphStateTsx10);
  const tmpResult43 = tmp(1662);
  const sharedValue4 = tmp(1662).useSharedValue(1);
  noop.useRef(false);
  noop.useRef(false);
  const items20 = [sharedValue4];
  const items21 = [sharedValue4];
  const callback = noop.useCallback(() => {
    const result = _undefined.set(0);
    if (_undefined2.current) {
      const result1 = _undefined.set(spring_spring.withSpring(1, VoicePanelSheetMorph.DOCK_SPACE_SPRING_CONFIG));
    } else {
      c2.current = true;
    }
  }, items20);
  const callback1 = noop.useCallback(() => {
    c1.current = true;
    if (_undefined3.current) {
      tmp.current = false;
      const result = _undefined.set(spring_spring.withSpring(1, VoicePanelSheetMorph.DOCK_SPACE_SPRING_CONFIG));
    }
  }, items21);
  const tmpResult44 = tmp(1662);
  const sharedValue5 = tmp(1662).useSharedValue(false);
  const tmpResult45 = tmp(1662);
  const items22 = [closure_18, sharedValue5, sharedValue, mode, c4];
  [tmp53, tmp54, tmp55, tmp56, tmp57] = items22;
  function useVoicePanelDockMorphStateTsx11() {
    value = _undefined.get();
    if (!value) {
      let gestureActive = _undefined2.get().gestureActive;
      if (gestureActive) {
        gestureActive = _undefined3.get() === _undefined4.PIP;
      }
      value = gestureActive;
    }
    return value;
  }
  const items23 = [tmp54, tmp55, tmp56, tmp57];
  useVoicePanelDockMorphStateTsx11.__closure = items23;
  useVoicePanelDockMorphStateTsx11.__workletHash = 2842369107004;
  useVoicePanelDockMorphStateTsx11.__initData = tmp53;
  const derivedValue4 = tmp(1662).useDerivedValue(useVoicePanelDockMorphStateTsx11);
  const tmpResult46 = tmp(1662);
  const items24 = [closure_19, tmp(5936).withSpring, derivedValue4, c5];
  [tmp59, tmp60, tmp61, tmp62] = items24;
  function useVoicePanelDockMorphStateTsx12() {
    let num = 0;
    if (_undefined2.get()) {
      num = 1;
    }
    return _undefined(num, c2);
  }
  const items25 = [tmp60, tmp61, tmp62];
  useVoicePanelDockMorphStateTsx12.__closure = items25;
  useVoicePanelDockMorphStateTsx12.__workletHash = 4055713938309;
  useVoicePanelDockMorphStateTsx12.__initData = tmp59;
  const derivedValue5 = tmp(1662).useDerivedValue(useVoicePanelDockMorphStateTsx12);
  const tmpResult47 = tmp(1662);
  const items26 = [closure_20, tmp(5936).withSpring, mode, c4, derivedValue1, tmp(12155).DOCK_SPACE_SPRING_CONFIG];
  c4 = undefined;
  [tmp64, tmp65, tmp66, tmp67, tmp68, tmp69] = items26;
  function useVoicePanelDockMorphStateTsx13() {
    let num = 0;
    if (_undefined2.get() === _undefined3.DISMISSED) {
      num = 0;
      if (_undefined4.get()) {
        num = 1;
      }
    }
    return _undefined(num, c4);
  }
  const items27 = [tmp65, tmp66, tmp67, tmp68, tmp69];
  useVoicePanelDockMorphStateTsx13.__closure = items27;
  useVoicePanelDockMorphStateTsx13.__workletHash = 11884228837973;
  useVoicePanelDockMorphStateTsx13.__initData = tmp64;
  const derivedValue6 = tmp(1662).useDerivedValue(useVoicePanelDockMorphStateTsx13);
  const tmpResult48 = tmp(1662);
  const tmp71 = useIsDockCoveredByActivityDefault();
  const items28 = [closure_21, tmp(5936).withSpring, tmp71, derivedValue2, tmp(12155).DOCK_SPACE_SPRING_CONFIG];
  [tmp72, tmp73, tmp74, tmp75, tmp76] = items28;
  function useVoicePanelDockMorphStateTsx14() {
    let num = 0;
    if (c1) {
      num = 0;
      if (1 === _undefined3.get()) {
        num = 1;
      }
    }
    return _undefined(num, c3);
  }
  const items29 = [tmp73, tmp74, tmp75, tmp76];
  useVoicePanelDockMorphStateTsx14.__closure = items29;
  useVoicePanelDockMorphStateTsx14.__workletHash = 15444941422787;
  useVoicePanelDockMorphStateTsx14.__initData = tmp72;
  const derivedValue7 = tmp(1662).useDerivedValue(useVoicePanelDockMorphStateTsx14);
  const tmpResult49 = tmp(1662);
  const sharedValue6 = tmp(1662).useSharedValue(mountsMinimized);
  const tmpResult50 = tmp(1662);
  const items30 = [
    closure_22,
    derivedValue1,
    sharedValue,
    mode,
    c4,
    wrapperDimensions,
    derivedValue,
    heldSheetTop,
    tmp(1662).clamp,
    derivedValue2,
    sharedValue6,
    tmp(5936).withSpring,
    tmp(12155).SHEET_MORPH_PHYSICS,
  ];
  c4 = undefined;
  c10 = undefined;
  c11 = undefined;
  [tmp79, tmp80, tmp81, tmp82, tmp83, tmp84, tmp85, tmp86, tmp87, tmp88, tmp89, tmp90, tmp91] = items30;
  function useVoicePanelDockMorphStateTsx15() {
    if (_undefined.get()) {
      value = _undefined2.get();
      if (value.gestureActive) {
        if (_undefined3.get() !== _undefined4.DISMISSED) {
          const diff = _undefined5.get().drawerHeight - _undefined6.get();
          const diff1 = diff - _undefined7.get();
          let num3 = 0;
          if (diff1 > 0) {
            num3 = _undefined8(value.y / diff1, 0, 1);
          }
          return num3;
        }
      }
      const value2 = _undefined9.get();
      let tmp8 = value2;
      if (!_undefined10.get()) {
        tmp8 = _undefined11(value2, c11);
      }
      return tmp8;
    } else {
      return 0;
    }
  }
  const items31 = [tmp80, tmp81, tmp82, tmp83, tmp84, tmp85, tmp86, tmp87, tmp88, tmp89, tmp90, tmp91];
  useVoicePanelDockMorphStateTsx15.__closure = items31;
  useVoicePanelDockMorphStateTsx15.__workletHash = 1912206671275;
  useVoicePanelDockMorphStateTsx15.__initData = tmp79;
  const derivedValue8 = tmp(1662).useDerivedValue(useVoicePanelDockMorphStateTsx15);
  const tmpResult51 = tmp(1662);
  const items32 = [closure_23, sharedValue6, derivedValue8, derivedValue2];
  [tmp93, tmp94, tmp95, tmp96] = items32;
  function useVoicePanelDockMorphStateTsx16() {
    value = _undefined.get();
    if (value) {
      const value2 = _undefined2.get();
      value = value2 === _undefined3.get();
    }
    return value;
  }
  const items33 = [tmp94, tmp95, tmp96];
  useVoicePanelDockMorphStateTsx16.__closure = items33;
  useVoicePanelDockMorphStateTsx16.__workletHash = 14318216426357;
  useVoicePanelDockMorphStateTsx16.__initData = tmp93;
  const items34 = [closure_24, sharedValue6];
  [tmp97, tmp98] = items34;
  function useVoicePanelDockMorphStateTsx17(arg0) {
    if (arg0) {
      const result = _undefined.set(false);
    }
  }
  const items35 = [tmp98];
  useVoicePanelDockMorphStateTsx17.__closure = items35;
  useVoicePanelDockMorphStateTsx17.__workletHash = 14577082908322;
  useVoicePanelDockMorphStateTsx17.__initData = tmp97;
  const animatedReaction3 = tmp(1662).useAnimatedReaction(
    useVoicePanelDockMorphStateTsx16,
    useVoicePanelDockMorphStateTsx17,
  );
  const tmpResult52 = tmp(1662);
  const sharedValue7 = tmp(1662).useSharedValue(null);
  const tmpResult53 = tmp(1662);
  const items36 = [closure_25, heldSheetTop, sharedValue7, wrapperDimensions];
  [tmp101, tmp102, tmp103, tmp104] = items36;
  function useVoicePanelDockMorphStateTsx18() {
    value = _undefined.get();
    if (null == _undefined2.get()) {
      if (value > 0) {
        const value2 = _undefined3.get();
        const size = {
          x: value2.drawerX,
          y: value2.drawerY + value,
          width: value2.drawerWidth,
          height: value2.drawerHeight - value,
        };
        return size;
      }
    }
    return _undefined2.get();
  }
  const items37 = [tmp102, tmp103, tmp104];
  useVoicePanelDockMorphStateTsx18.__closure = items37;
  useVoicePanelDockMorphStateTsx18.__workletHash = 7259243882893;
  useVoicePanelDockMorphStateTsx18.__initData = tmp101;
  const derivedValue9 = tmp(1662).useDerivedValue(useVoicePanelDockMorphStateTsx18);
  const tmpResult54 = tmp(1662);
  const items38 = [
    closure_26,
    sharedValue7,
    connected,
    derivedValue8,
    tmp(12155).SHEET_MORPH_PHYSICS,
    sharedValue,
    mode,
    c4,
  ];
  c4 = undefined;
  c6 = undefined;
  [tmp106, tmp107, tmp108, tmp109, tmp110, tmp111, tmp112, tmp113] = items38;
  function useVoicePanelDockMorphStateTsx19() {
    value = null != _undefined.get();
    if (value) {
      value = _undefined2.get();
    }
    if (value) {
      let gestureActive = _undefined3.get() >= 1 - _undefined4.restDisplacementThreshold;
      if (!gestureActive) {
        gestureActive = _undefined5.get().gestureActive;
      }
      if (!gestureActive) {
        gestureActive = _undefined6.get() === _undefined7.DISMISSED;
      }
      value = gestureActive;
    }
    return value;
  }
  const items39 = [tmp107, tmp108, tmp109, tmp110, tmp111, tmp112, tmp113];
  useVoicePanelDockMorphStateTsx19.__closure = items39;
  useVoicePanelDockMorphStateTsx19.__workletHash = 3357926863821;
  useVoicePanelDockMorphStateTsx19.__initData = tmp106;
  const items40 = [closure_27, sharedValue7];
  [tmp114, tmp115] = items40;
  function useVoicePanelDockMorphStateTsx20(arg0) {
    if (arg0) {
      const result = _undefined.set(null);
    }
  }
  const items41 = [tmp115];
  useVoicePanelDockMorphStateTsx20.__closure = items41;
  useVoicePanelDockMorphStateTsx20.__workletHash = 2820041105024;
  useVoicePanelDockMorphStateTsx20.__initData = tmp114;
  const animatedReaction4 = tmp(1662).useAnimatedReaction(
    useVoicePanelDockMorphStateTsx19,
    useVoicePanelDockMorphStateTsx20,
  );
  const tmpResult55 = tmp(1662);
  const sharedValue8 = tmp(1662).useSharedValue(0);
  const tmpResult56 = tmp(1662);
  const items42 = [closure_28, sharedValue, mode, c4, derivedValue3, derivedValue8, tmp(12155).SHEET_MORPH_PHYSICS];
  [tmp118, tmp119, tmp120, tmp121, tmp122, tmp123, tmp124] = items42;
  function useVoicePanelDockMorphStateTsx21() {
    const gestureActive = _undefined.get().gestureActive;
    let tmp2 = _undefined2.get() === _undefined3.DISMISSED;
    if (!tmp2) {
      let tmp3 = gestureActive;
      if (gestureActive) {
        tmp3 = _undefined2.get() === tmp.PANEL;
      }
      tmp2 = tmp3;
    }
    if (!tmp2) {
      let tmp4 = !gestureActive;
      if (!gestureActive) {
        value = _undefined4.get();
        let tmp7 = !value;
        if (value) {
          tmp7 = _undefined5.get() <= _undefined6.restDisplacementThreshold;
        }
        tmp4 = tmp7;
      }
      tmp2 = tmp4;
    }
    return tmp2;
  }
  const items43 = [tmp119, tmp120, tmp121, tmp122, tmp123, tmp124];
  useVoicePanelDockMorphStateTsx21.__closure = items43;
  useVoicePanelDockMorphStateTsx21.__workletHash = 2660722775839;
  useVoicePanelDockMorphStateTsx21.__initData = tmp118;
  const items44 = [closure_29, sharedValue8, tmp(5951).withTiming, tmp(12155).DOCK_CONTENT_SWAP_TIMING];
  [tmp125, tmp126, tmp127, tmp128] = items44;
  function useVoicePanelDockMorphStateTsx22(arg0) {
    let tmp = arg0;
    if (arg0) {
      tmp = 0 !== _undefined.get();
    }
    if (tmp) {
      const result = _undefined.set(_undefined2(0, c2));
    }
  }
  const items45 = [tmp126, tmp127, tmp128];
  useVoicePanelDockMorphStateTsx22.__closure = items45;
  useVoicePanelDockMorphStateTsx22.__workletHash = 8727620680019;
  useVoicePanelDockMorphStateTsx22.__initData = tmp125;
  const animatedReaction5 = tmp(1662).useAnimatedReaction(
    useVoicePanelDockMorphStateTsx21,
    useVoicePanelDockMorphStateTsx22,
  );
  const tmpResult57 = tmp(1662);
  const items46 = [closure_30, isRemoteDrawer, sharedValue8, derivedValue3];
  [tmp130, tmp131, tmp132, tmp133] = items46;
  function useVoicePanelDockMorphStateTsx23() {
    value = _undefined.get();
    if (value) {
      let value2 = _undefined2.get() > 0;
      if (!value2) {
        value2 = _undefined3.get();
      }
      value = value2;
    }
    return value;
  }
  const items47 = [tmp131, tmp132, tmp133];
  useVoicePanelDockMorphStateTsx23.__closure = items47;
  useVoicePanelDockMorphStateTsx23.__workletHash = 13673634769889;
  useVoicePanelDockMorphStateTsx23.__initData = tmp130;
  const derivedValue10 = tmp(1662).useDerivedValue(useVoicePanelDockMorphStateTsx23);
  const tmpResult58 = tmp(1662);
  const items48 = [closure_31, c6, derivedValue5, isRemoteDrawer, derivedValue8];
  [tmp135, tmp136, tmp137, tmp138, tmp139] = items48;
  function useVoicePanelDockMorphStateTsx24() {
    value = _undefined2.get();
    let num = 0;
    if (_undefined3.get()) {
      num = 1 - _undefined4.get();
    }
    return _undefined(Math.max(value, num));
  }
  const items49 = [tmp136, tmp137, tmp138, tmp139];
  useVoicePanelDockMorphStateTsx24.__closure = items49;
  useVoicePanelDockMorphStateTsx24.__workletHash = 2481539846698;
  useVoicePanelDockMorphStateTsx24.__initData = tmp135;
  const derivedValue11 = tmp(1662).useDerivedValue(useVoicePanelDockMorphStateTsx24);
  const tmpResult59 = tmp(1662);
  const sharedValue9 = tmp(1662).useSharedValue(false);
  const tmpResult60 = tmp(1662);
  const sharedValue10 = tmp(1662).useSharedValue(false);
  const tmpResult61 = tmp(1662);
  const items50 = [
    closure_32,
    derivedValue1,
    sharedValue9,
    sharedValue,
    sharedValue10,
    derivedValue2,
    tmp(12155).SHEET_MORPH_PHYSICS,
    derivedValue8,
    derivedValue5,
    sharedValue8,
    sharedValue7,
  ];
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  [tmp143, tmp144, tmp145, tmp146, tmp147, tmp148, tmp149, tmp150, tmp151, tmp152, tmp153] = items50;
  function useVoicePanelDockMorphStateTsx25() {
    if (_undefined.get()) {
      if (!_undefined2.get()) {
        if (!_undefined3.get().gestureActive) {
          if (_undefined4.get()) {
            return false;
          } else if (1 !== _undefined5.get()) {
            return false;
          } else {
            const restDisplacementThreshold = _undefined6.restDisplacementThreshold;
            let tmp7 = _undefined7.get() >= 1 - restDisplacementThreshold;
            if (tmp7) {
              tmp7 = _undefined8.get() <= restDisplacementThreshold;
            }
            if (tmp7) {
              tmp7 = 0 === _undefined9.get();
            }
            if (tmp7) {
              tmp7 = null == _undefined10.get();
            }
            return tmp7;
          }
        }
      }
    }
    return false;
  }
  const items51 = [tmp144, tmp145, tmp146, tmp147, tmp148, tmp149, tmp150, tmp151, tmp152, tmp153];
  useVoicePanelDockMorphStateTsx25.__closure = items51;
  useVoicePanelDockMorphStateTsx25.__workletHash = 9044865456960;
  useVoicePanelDockMorphStateTsx25.__initData = tmp143;
  const derivedValue12 = tmp(1662).useDerivedValue(useVoicePanelDockMorphStateTsx25);
  const tmpResult62 = tmp(1662);
  const sharedValue11 = tmp(1662).useSharedValue(0);
  const tmpResult63 = tmp(1662);
  const items52 = [closure_33, safeArea];
  [tmp156, tmp157] = items52;
  function useVoicePanelDockMorphStateTsx26() {
    return _undefined.get().left;
  }
  const items53 = [tmp157];
  useVoicePanelDockMorphStateTsx26.__closure = items53;
  useVoicePanelDockMorphStateTsx26.__workletHash = 12867596693406;
  useVoicePanelDockMorphStateTsx26.__initData = tmp156;
  const derivedValue13 = tmp(1662).useDerivedValue(useVoicePanelDockMorphStateTsx26);
  const tmpResult64 = tmp(1662);
  const items54 = [closure_34, sharedValue11, derivedValue13, wrapperDimensions];
  [tmp159, tmp160, tmp161, tmp162] = items54;
  function useVoicePanelDockMorphStateTsx27() {
    value = _undefined.get();
    let num = 0;
    if (value > 0) {
      const _Math = Math;
      const sum = _undefined2.get() + value;
      num = Math.min(sum, _undefined3.get().drawerWidth);
    }
    return num;
  }
  const items55 = [tmp160, tmp161, tmp162];
  useVoicePanelDockMorphStateTsx27.__closure = items55;
  useVoicePanelDockMorphStateTsx27.__workletHash = 17287529949309;
  useVoicePanelDockMorphStateTsx27.__initData = tmp159;
  const derivedValue14 = tmp(1662).useDerivedValue(useVoicePanelDockMorphStateTsx27);
  const tmpResult65 = tmp(1662);
  const sharedValue12 = tmp(1662).useSharedValue(wrapperDimensions.get().drawerWidth);
  const tmpResult66 = tmp(1662);
  const items56 = [
    closure_35,
    isDockEnabled,
    wrapperDimensions,
    derivedValue14,
    sharedValue7,
    derivedValue8,
    derivedValue2,
    sharedValue8,
  ];
  c5 = undefined;
  c6 = undefined;
  [tmp165, tmp166, tmp167, tmp168, tmp169, tmp170, tmp171, tmp172] = items56;
  function useVoicePanelDockMorphStateTsx28() {
    if (c0) {
      const drawerWidth = _undefined2.get().drawerWidth;
      value = _undefined3.get();
      let tmp6 = tmp5;
      if (value > 0) {
        tmp6 = value < drawerWidth;
      }
      if (null != _undefined4.get()) {
        let sum = drawerWidth;
        if (tmp6) {
          sum = drawerWidth + (value - drawerWidth) * tmp14;
        }
        const obj2 = { width: sum, isWide: !tmp6, isMeasured: tmp5, follows: true };
        return obj2;
      } else {
        let tmp9 = !tmp6;
        if (tmp6) {
          tmp9 = 0 === _undefined6.get();
        }
        if (!tmp9) {
          tmp9 = _undefined7.get() > 0;
        }
        let tmp12 = value;
        if (tmp9) {
          tmp12 = drawerWidth;
        }
        const obj = { width: tmp12, isWide: tmp9, isMeasured: tmp5, follows: false };
        return obj;
      }
    } else {
      return null;
    }
  }
  const items57 = [tmp166, tmp167, tmp168, tmp169, tmp170, tmp171, tmp172];
  useVoicePanelDockMorphStateTsx28.__closure = items57;
  useVoicePanelDockMorphStateTsx28.__workletHash = 9826604294943;
  useVoicePanelDockMorphStateTsx28.__initData = tmp165;
  const items58 = [closure_36, sharedValue12, tmp(5936).withSpring, tmp(12155).SHEET_MORPH_PHYSICS];
  [tmp173, tmp174, tmp175, tmp176] = items58;
  function useVoicePanelDockMorphStateTsx29(arg0, width) {
    width = arg0;
    if (null != arg0) {
      const follows = width.follows;
      let isMeasured = !follows;
      if (!follows) {
        isMeasured = null != width;
      }
      if (isMeasured) {
        isMeasured = width.isMeasured;
      }
      if (isMeasured) {
        isMeasured = width.isWide !== width.isWide;
      }
      if (isMeasured) {
        width = width.width;
        let width2 = _undefined2(width, c2);
      } else {
        width2 = width.width;
      }
      const result = _undefined.set(width2);
    }
  }
  const items59 = [tmp174, tmp175, tmp176];
  useVoicePanelDockMorphStateTsx29.__closure = items59;
  useVoicePanelDockMorphStateTsx29.__workletHash = 2405103657907;
  useVoicePanelDockMorphStateTsx29.__initData = tmp173;
  const animatedReaction6 = tmp(1662).useAnimatedReaction(
    useVoicePanelDockMorphStateTsx28,
    useVoicePanelDockMorphStateTsx29,
  );
  const tmpResult67 = tmp(1662);
  const items60 = [closure_37, wrapperDimensions, derivedValue13, derivedValue14, tmp(1662).clamp, sharedValue12];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c4 = undefined;
  [tmp178, tmp179, tmp180, tmp181, tmp182, tmp183] = items60;
  function useVoicePanelDockMorphStateTsx30() {
    const drawerWidth = _undefined.get().drawerWidth;
    value = _undefined2.get();
    const value2 = _undefined3.get();
    const diff = drawerWidth - value2;
    let num = 0;
    if (value > 0) {
      num = 0;
      if (value2 > 0) {
        num = 0;
        if (diff > 0) {
          num = value * _undefined4((drawerWidth - _undefined5.get()) / diff, 0, 1);
        }
      }
    }
    return num;
  }
  const items61 = [tmp179, tmp180, tmp181, tmp182, tmp183];
  useVoicePanelDockMorphStateTsx30.__closure = items61;
  useVoicePanelDockMorphStateTsx30.__workletHash = 16698708043823;
  useVoicePanelDockMorphStateTsx30.__initData = tmp178;
  const tmpResult68 = tmp(1662);
  return {
    beginDockEntry: callback,
    committedMode: sharedValue1,
    dockContentSwap: sharedValue8,
    dockEntryProgress: sharedValue4,
    dockHeight: derivedValue,
    dockJoinMorphOrigin: sharedValue7,
    dockMinimizeProgress: derivedValue8,
    dockPressProgress: derivedValue5,
    dockPressed: sharedValue5,
    dockRestLeft: derivedValue13,
    dockRestWidth: derivedValue14,
    dockSlotWidth: sharedValue11,
    dockSheetLeft: tmp(1662).useDerivedValue(useVoicePanelDockMorphStateTsx30),
    dockSheetWidth: sharedValue12,
    dockTouched: sharedValue9,
    isDockInLayout: derivedValue12,
    isDockSlotEmpty: sharedValue10,
    handleDockSheetLayout: callback1,
    dockActivityHideProgress: derivedValue7,
    isDockConnected: derivedValue1,
    isDockExpanding: derivedValue3,
    isHeldElsewhere,
    isRemoteDrawer,
    isRemoteDrawerShown: derivedValue10,
    dockRowInset: derivedValue11,
    heldSheetTop,
    sheetExitProgress: derivedValue6,
    sheetMorphOrigin: derivedValue9,
  };
}
