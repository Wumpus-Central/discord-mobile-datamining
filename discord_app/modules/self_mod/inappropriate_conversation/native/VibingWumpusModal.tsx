// discord_app/modules/self_mod/inappropriate_conversation/native/VibingWumpusModal.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import Navigator from "../../../../design/components/Navigator/native/Navigator.native.tsx";
import InappropriateConversationsActionCreators from "../InappropriateConversationsActionCreators.tsx";
import _modDef11719 from "../../../../../discord_assets/assets/images/native/self_mod/vibing_wumpus_rings-2x.png.js";
import _modDef11720 from "../../../../../discord_assets/assets/images/native/self_mod/vibing_wumpus_rings-3x.png.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";

require = fn;
class VibingWumpusScreen {
  constructor() {
    tmp = closure_15();
    tmp2 = closure_3(closure_4.useState(false), 2);
    first = tmp2[0];
    closure_0 = first;
    closure_1 = tmp2[1];
    ref = closure_4.useRef(null);
    closure_2 = ref;
    tmp5 = closure_0;
    tmp6 = closure_2;
    obj = closure_0(closure_2[12]);
    items = [];
    items[0] = closure_6;
    stateFromStores = obj.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
    closure_3 = stateFromStores;
    effect = closure_4.useEffect(() => {
      let date = new Date();
      let result = date(ref[13]).playVibingWumpusMusic();
      obj = date(ref[13]);
      closure_1(ref[14]).track(constants3.VIBING_WUMPUS_VIEWED, { source: constants2.INAPPROPRIATE_CONVERSATION });
      return () => {
        const obj2 = { duration_open_ms: null, source: null };
        date = new Date();
        const time = date.getTime();
        obj2.duration_open_ms = time - date.getTime();
        obj2.source = constants2.INAPPROPRIATE_CONVERSATION;
        closure_1(ref[14]).track(constants3.VIBING_WUMPUS_CLOSED, obj2);
        obj = closure_1(ref[14]);
        const result = first(ref[13]).stopVibingWumpusMusic();
      };
    }, []);
    tmp9 = jsxs;
    tmp11 = jsx;
    tmp10 = Fragment;
    tmp12 = closure_1;
    obj1 = { source: null, style: null };
    tmp13 = closure_1(closure_2[15]);
    obj3 = closure_0(closure_2[16]);
    obj1.source = obj3.getAssetSource(closure_14);
    obj1.style = tmp.rings;
    items1 = [,];
    items1[0] = jsx(tmp13, obj1);
    tmp14 = View;
    obj14 = { style: tmp.container, children: null };
    obj15 = { source: null, ref: null, autoPlay: null, loop: true, style: null, progress: null };
    tmp15 = closure_1(closure_2[17]);
    obj15.source = closure_0(closure_2[18]);
    obj15.ref = ref;
    obj15.autoPlay = !stateFromStores;
    obj15.style = tmp.wumpus;
    num = undefined;
    if (stateFromStores) {
      num = 0.8;
    }
    obj15.progress = num;
    items2 = [, ,];
    items2[0] = tmp11(tmp15, obj15);
    obj16 = { style: tmp.warningText, children: null };
    obj17 = { variant: "heading-xl/semibold", style: tmp.takeoverHeader, accessibilityRole: "header", children: null };
    intl = tmp5(tmp6[20]).intl;
    obj17.children = intl.string(tmp5(tmp6[20]).t.L4ifkZ);
    items3 = [,];
    items3[0] = tmp11(tmp5(tmp6[19]).Text, obj17);
    obj18 = { variant: "body-md/medium", style: tmp.takeoverDescription, children: null };
    intl2 = tmp5(tmp6[20]).intl;
    obj18.children = intl2.string(tmp5(tmp6[20]).t.R8LCMZ);
    items3[1] = tmp11(tmp5(tmp6[19]).Text, obj18);
    obj16.children = items3;
    items2[1] = tmp9(tmp14, obj16);
    obj19 = { style: tmp.ctaContainer, children: null };
    obj20 = { variant: "primary", size: "lg", text: null, grow: true, onPress: null };
    intl3 = tmp5(tmp6[20]).intl;
    obj20.text = intl3.string(tmp5(tmp6[20]).t["8eKkaf"]);
    obj20.onPress = function handleBackToConversation() {
      closure_1(ref[14]).track(constants3.VIBING_WUMPUS_ACTION, { action: constants.BACK_TO_CONVERSATION });
      obj = closure_1(ref[14]);
      const obj2 = { action: constants.BACK_TO_CONVERSATION };
      closure_1(ref[22]).popWithKey(VIBING_WUMPUS_MODAL_KEY);
    };
    items4 = [,];
    items4[0] = tmp11(tmp5(tmp6[21]).Button, obj20);
    intl4 = tmp5(tmp6[20]).intl;
    string = intl4.string;
    t = tmp5(tmp6[20]).t;
    if (first) {
      stringResult = string(t.RscU7I);
    } else {
      stringResult = string(t.ZcgDJX);
    }
    obj21 = {
      variant: "tertiary",
      size: "lg",
      text: stringResult,
      grow: true,
      onPress: function handlePauseTogglePress() {
        obj = InappropriateConversationsActionCreators;
        if (first) {
          const result = obj.playVibingWumpusMusic();
          const obj3 = { action: constants.PLAY };
          AnalyticsUtilsDefault.track(AnalyticEvents.VIBING_WUMPUS_ACTION, obj3);
        } else {
          const result1 = obj.pauseVibingWumpusMusic();
          const obj5 = { action: constants.PAUSE };
          AnalyticsUtilsDefault.track(AnalyticEvents.VIBING_WUMPUS_ACTION, obj5);
        }
        let tmp14 = stateFromStores;
        if (!stateFromStores) {
          if (first) {
            const current = ref.current;
            if (current != null) {
              current.resume();
            }
          }
          closure_1(!first);
        }
        if (!tmp14) {
          tmp14 = first;
        }
        if (!tmp14) {
          const current2 = ref.current;
          if (current2 != null) {
            current2.pause();
          }
        }
      },
      icon: null,
    };
    if (first) {
      PauseIcon = tmp5(tmp6[23]).PlayIcon;
    } else {
      PauseIcon = tmp5(tmp6[24]).PauseIcon;
    }
    obj22 = { children: null };
    obj23 = { size: "md", color: tmp12(tmp6[11]).colors.REDESIGN_BUTTON_TERTIARY_TEXT };
    obj21.icon = tmp11(PauseIcon, obj23);
    items4[1] = tmp11(tmp5(tmp6[21]).Button, obj21);
    obj19.children = items4;
    items2[2] = tmp9(tmp14, obj19);
    obj14.children = items2;
    items1[1] = tmp9(tmp14, obj14);
    obj22.children = items1;
    return tmp9(tmp10, obj22);
  }
}
const View = fn(17).View;
const VIBING_WUMPUS_MODAL_KEY = fn(11664).VIBING_WUMPUS_MODAL_KEY;
const InappropriateConversationsConstants = fn(11718);
({ VibingWumpusAction: closure_8, VibingWumpusSource: closure_9 } = InappropriateConversationsConstants);
const AnalyticEvents = fn(1071).AnalyticEvents;
const jsxProd = fn(21);
({ jsx: closure_11, jsxs: closure_12, Fragment: map1 } = jsxProd);
let obj = { 1: null, 2: { uri: _modDef11719 }, 3: null };
let obj2 = { uri: _modDef11719 };
obj[2] = { uri: _modDef11719 };
let obj3 = { uri: _modDef11719 };
obj[3] = { uri: _modDef11720 };
const createStyles = fn(5204);
let obj6 = {
  container: null,
  warningText: null,
  ctaContainer: null,
  takeoverHeader: null,
  takeoverDescription: null,
  wumpus: null,
  rings: null,
};
let obj4 = { uri: _modDef11720 };
obj6.container = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: nativeDefault.space.PX_32,
  gap: nativeDefault.space.PX_16,
  height: "100%",
};
let obj7 = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: nativeDefault.space.PX_32,
  gap: nativeDefault.space.PX_16,
  height: "100%",
};
obj6.warningText = { marginBottom: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_4 };
let obj8 = { marginBottom: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_4 };
obj6.ctaContainer = { display: "flex", alignItems: "center", alignSelf: "stretch", gap: nativeDefault.space.PX_16 };
obj6.takeoverHeader = { textAlign: "center" };
obj6.takeoverDescription = { textAlign: "center" };
obj6.wumpus = { height: 187 };
obj6.rings = { position: "absolute", width: "100%", height: 440, top: 120 };
const colors = createStyles.createStyles(obj6);
const size = fn(2);
let result = size.fileFinishedImporting("modules/self_mod/inappropriate_conversation/native/VibingWumpusModal.tsx");

export default function VibingWumpusModal() {
  obj = {
    screens: {
      VIBING_WUMPUS: {
        title: "",
        fullscreen: true,
        headerShown: false,
        render() {
          return closure_1_11(VibingWumpusScreen, {});
        },
      },
    },
    initialRouteName: "VIBING_WUMPUS",
  };
  return closure_1_11(Navigator.Navigator, obj);
}
export { VibingWumpusScreen };
