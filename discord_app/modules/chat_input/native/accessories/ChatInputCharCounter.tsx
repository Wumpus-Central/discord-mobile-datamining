// discord_app/modules/chat_input/native/accessories/ChatInputCharCounter.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import HapticUtils from "../../../haptics/HapticUtils.native.tsx";
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import PremiumUpsellUtilsDefault from "../../../../utils/native/PremiumUpsellUtils.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../stores/UserStore.tsx";

require = fn;
const Constants = fn(1071);
({ MAX_MESSAGE_LENGTH: closure_6, UpsellTypes: metroImportDefault } = Constants);
const PremiumUpsellTypes = fn(1394).PremiumUpsellTypes;
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
const createStyles = fn(5398);
let obj = { container: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 } };
let closure_11 = createStyles.createStyles(obj);
class ChatCounter {
  constructor(arg0) {
    ({ style, analyticsLocations } = global);
    onSelectOverflow = global.onSelectOverflow;
    closure_2 = undefined;
    closure_3 = undefined;
    closure_4 = undefined;
    closure_5 = undefined;
    closure_6 = undefined;
    tmp = closure_11();
    tmp2 = analyticsLocations;
    tmp3 = closure_2;
    obj = analyticsLocations(closure_2[8]);
    items = [];
    items[0] = closure_5;
    stateFromStores = obj.useStateFromStores(items, () =>
      onSelectOverflow(stateFromStores[9]).canUseIncreasedMessageLength(_undefined.getCurrentUser()),
    );
    closure_2 = stateFromStores;
    tmp5 = onSelectOverflow(closure_2[10])();
    closure_3 = tmp5;
    obj2 = analyticsLocations(closure_2[11]);
    charCounterWarningThreshold = obj2.getCharCounterWarningThreshold(tmp5);
    tmp7 = closure_3(closure_4.useState(0), 2);
    [tmp8, closure_4] = tmp7;
    diff = tmp8 - tmp5;
    closure_5 = diff;
    tmp10 = tmp8 > closure_6;
    tmp11 = closure_3(closure_4.useState(null), 2);
    [tmp12, closure_6] = tmp11;
    imperativeHandle = closure_4.useImperativeHandle(global.ref, () => ({
      onMessageLengthChanged(length, arg1) {
        closure_0 = arg1;
        closure_1_4(length);
        closure_1_6((start) => {
          start = undefined;
          if (start != null) {
            start = start.start;
          }
          let start1;
          if (closure_0 != null) {
            start1 = closure_0.start;
          }
          let tmp4 = closure_0;
          if (start === start1) {
            let end;
            if (start != null) {
              end = start.end;
            }
            let end1;
            if (closure_0 != null) {
              end1 = closure_0.end;
            }
            tmp4 = closure_0;
            if (end === end1) {
              tmp4 = start;
            }
          }
          return tmp4;
        });
      },
    }));
    items1 = [, , , ,];
    items1[0] = analyticsLocations;
    items1[1] = stateFromStores;
    items1[2] = tmp5;
    items1[3] = diff;
    items1[4] = onSelectOverflow;
    callback = closure_4.useCallback(() => {
      if (onSelectOverflow()) {
        const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_LIGHT);
      } else if (stateFromStores) {
        if (c5 > 0) {
          const obj2 = { text: null };
          const intl = util.intl;
          obj2.text = intl.string(util.t.YSRIqa);
          ToastActionCreatorsDefault.open("premium-message-length-info-toast", obj2);
        } else {
          const obj3 = { text: null };
          const intl2 = util.intl;
          const obj5 = { maxLength };
          obj3.text = intl2.formatToPlainString(util.t.vcvHa0, obj5);
          ToastActionCreatorsDefault.open("premium-message-length-info-toast", obj3);
        }
      } else {
        const obj8 = { initialUpsellKey: constants.LONGER_MESSAGE, analyticsLocations, analyticsProperties: null };
        const obj9 = { type: PremiumUpsellTypes.MESSAGE_LENGTH_UPSELL };
        obj8.analyticsProperties = obj9;
        const result1 = PremiumUpsellUtilsDefault.handleShowUpsellAlert(obj8);
      }
    }, items1);
    if (diff > 0) {
      tmp20 = jsxs;
      obj1 = {
        onPress: null,
        style: null,
        accessibilityRole: null,
        accessibilityLabel: null,
        accessibilityValue: null,
        children: null,
      };
      obj1.onPress = callback;
      items2 = [,];
      items2[0] = tmp.container;
      items2[1] = style;
      obj1.style = items2;
      str = undefined;
      if (null != tmp12) {
        str = "button";
      }
      obj1.accessibilityRole = str;
      stringResult = undefined;
      if (null != tmp12) {
        intl = tmp2(tmp3[15]).intl;
        stringResult = intl.string(tmp2(tmp3[15]).t.YSRIqa);
      }
      obj1.accessibilityLabel = stringResult;
      tmp22 = undefined;
      if (null != tmp12) {
        obj10 = { text: null };
        intl2 = tmp2(tmp3[15]).intl;
        obj11 = { remainingCharacters: null };
        obj11.remainingCharacters = -diff;
        obj10.text = intl2.formatToPlainString(tmp2(tmp3[15]).t.fR1cof, obj11);
        tmp22 = obj10;
      }
      obj1.accessibilityValue = tmp22;
      tmp23 = jsx;
      obj12 = { color: "text-feedback-critical", lineClamp: 1, variant: "footnote/semibold", children: null };
      tmp24 = globalThis;
      _HermesInternal = HermesInternal;
      str2 = "-";
      obj12.children = "-" + diff;
      items3 = [,];
      items3[0] = jsx(tmp2(tmp3[17]).Text, obj12);
      tmp23Result = null;
      if (!stateFromStores) {
        tmp23Result = tmp23(tmp2(tmp3[18]).NitroWheelIcon, { size: "xs", color: "icon-muted" });
      }
      items3[1] = tmp23Result;
      obj1.children = items3;
      tmp20Result = tmp20(tmp2(tmp3[16]).PressableOpacity, obj1);
    } else if (diff >= -charCounterWarningThreshold) {
      tmp17 = jsxs;
      obj13 = { onPress: null, style: null, children: null };
      obj13.onPress = callback;
      items4 = [,];
      items4[0] = tmp.container;
      items4[1] = style;
      obj13.style = items4;
      tmp18 = jsx;
      obj14 = { color: "text-default", lineClamp: 1, variant: "footnote/semibold", children: null };
      obj14.children = -diff;
      items5 = [,];
      items5[0] = jsx(tmp2(tmp3[17]).Text, obj14);
      tmp18Result = null;
      if (tmp10) {
        tmp18Result = tmp18(tmp2(tmp3[18]).NitroWheelIcon, { size: "xs", color: "icon-muted" });
      }
      items5[1] = tmp18Result;
      obj13.children = items5;
      tmp20Result = tmp17(tmp2(tmp3[16]).PressableOpacity, obj13);
    } else {
      tmp20Result = null;
      if (tmp10) {
        tmp16 = jsx;
        obj15 = { onPress: null, style: null, children: null };
        obj15.onPress = callback;
        items6 = [,];
        items6[0] = tmp.container;
        items6[1] = style;
        obj15.style = items6;
        obj15.children = jsx(tmp2(tmp3[18]).NitroWheelIcon, { size: "xs", color: "icon-muted" });
        tmp20Result = jsx(tmp2(tmp3[16]).PressableOpacity, obj15);
      }
    }
    return tmp20Result;
  }
}
ChatCounter.displayName = "ChatInputCharCounter";
let obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
const size = fn(2);
let result = size.fileFinishedImporting("modules/chat_input/native/accessories/ChatInputCharCounter.tsx");

export default noop.memo(ChatCounter);
