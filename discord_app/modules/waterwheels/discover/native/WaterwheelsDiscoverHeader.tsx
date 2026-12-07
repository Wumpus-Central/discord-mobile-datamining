// discord_app/modules/waterwheels/discover/native/WaterwheelsDiscoverHeader.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef2682 from "../../Waterwheels.messages.js";
import HapticUtils from "../../../haptics/HapticUtils.native.tsx";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import GameControllerIcon from "../../../../design/components/Icon/native/redesign/generated/GameControllerIcon.tsx";
import useGameRecordsDefault from "../../../games/hooks/useGameRecords.tsx";
import openWaterwheelsInterestPickerDefault from "../../interest/native/openWaterwheelsInterestPicker.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import InterestPickerSessionStore from "../../interest/InterestPickerSessionStore.tsx";

const require = globalThis.__r;

require = fn;
function openPicker() {
  const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_LIGHT);
  openWaterwheelsInterestPickerDefault(true);
}
get_ActivityIndicator = fn(17);
({ Pressable: c3, StyleSheet: closure_4, View: hasOwnProperty } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const PX_32 = nativeDefault.space.PX_32;
const PX_12 = nativeDefault.space.PX_12;
const createStyles = fn(5186);
let closure_11 = createStyles.createStyles((arg0) => {
  let BACKGROUND_BASE_LOWER = arg0;
  const obj = {
    header: null,
    title: null,
    picks: null,
    icon: null,
    ring: null,
    overflowChip: null,
    overflowBacking: null,
    overflowBase: null,
    overflowFill: null,
    overlap: null,
    image: null,
    placeholder: null,
  };
  const merged = Object.assign(nativeDefault.shadows.SHADOW_LOW);
  obj.header = {
    height: nativeDefault.space.PX_64,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingVertical: nativeDefault.space.PX_4,
    borderBottomWidth: 1,
    borderBottomColor: nativeDefault.colors.BORDER_SUBTLE,
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
    zIndex: 1,
  };
  obj.title = { flexShrink: 1 };
  const obj2 = {
    height: nativeDefault.space.PX_64,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingVertical: nativeDefault.space.PX_4,
    borderBottomWidth: 1,
    borderBottomColor: nativeDefault.colors.BORDER_SUBTLE,
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
    zIndex: 1,
  };
  obj.picks = {
    minWidth: nativeDefault.space.PX_48,
    minHeight: nativeDefault.space.PX_48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  };
  const size = {
    width: PX_32,
    height: PX_32,
    borderRadius: nativeDefault.radii.sm,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
    alignItems: "center",
    justifyContent: "center",
  };
  obj.icon = size;
  const rect = {
    position: "absolute",
    top: -3,
    bottom: -3,
    left: -3,
    right: -3,
    borderWidth: 3,
    borderColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
    borderRadius: nativeDefault.radii.sm + 3,
  };
  obj.ring = rect;
  const obj3 = {
    minWidth: nativeDefault.space.PX_48,
    minHeight: nativeDefault.space.PX_48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  };
  obj.overflowChip = {
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_MUTED,
  };
  const obj5 = {};
  const merged1 = Object.assign(absoluteFillObject.absoluteFillObject);
  obj5.borderRadius = nativeDefault.radii.sm;
  if (arg0 == null) {
    BACKGROUND_BASE_LOWER = nativeDefault.colors.BACKGROUND_BASE_LOWER;
  }
  obj5.backgroundColor = BACKGROUND_BASE_LOWER;
  obj.overflowBacking = obj5;
  const obj6 = {};
  const merged2 = Object.assign(absoluteFillObject.absoluteFillObject);
  obj6.borderRadius = nativeDefault.radii.sm;
  obj6.backgroundColor = nativeDefault.colors.BACKGROUND_BASE_LOWER;
  obj.overflowBase = obj6;
  const obj7 = {};
  const merged3 = Object.assign(absoluteFillObject.absoluteFillObject);
  obj7.borderRadius = nativeDefault.radii.sm;
  obj7.backgroundColor = nativeDefault.colors.BACKGROUND_MOD_SUBTLE;
  obj.overflowFill = obj7;
  obj.overlap = { marginLeft: -PX_12 };
  const size1 = { width: PX_32, height: PX_32, borderRadius: nativeDefault.radii.sm };
  obj.image = size1;
  const size2 = {
    width: PX_32,
    height: PX_32,
    borderRadius: nativeDefault.radii.sm,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  };
  obj.placeholder = size2;
  return obj;
});
let size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverHeader.tsx");

export default function WaterwheelsDiscoverHeader(status) {
  _require = undefined;
  const tmp3 = closure_11(require("client_themes/ClientThemesUtils").useGradientValue());
  _require = tmp3;
  let obj = require("client_themes/ClientThemesUtils");
  items = [InterestPickerSessionStore];
  const stateFromStoresArray = require("initialize").useStateFromStoresArray(items, () => picks.getPicks());
  importDefault = useGameRecordsDefault(stateFromStoresArray);
  let num = 4;
  if (stateFromStoresArray.length > 4) {
    num = 3;
  }
  const substr = stateFromStoresArray.slice(0, num);
  const diff = stateFromStoresArray.length - substr.length;
  if ("loading" === status.status) {
    let obj3 = { style: tmp3.placeholder, accessible: false };
    let tmp13Result = closure_7(closure_5, obj3);
    let tmp8 = closure_7;
  } else if (0 === stateFromStoresArray.length) {
    let obj4 = { variant: "secondary", size: "sm", accessibilityLabel: null, icon: null, onPress: null };
    const intl2 = tmp(1113).intl;
    obj4.accessibilityLabel = intl2.string(tmp4(2682).SCFT8N);
    obj4.icon = closure_7(tmp(7860).GameControllerIcon, { size: "sm" });
    obj4.onPress = openPicker;
    tmp13Result = closure_7(tmp(8039).IconButton, obj4);
    tmp8 = closure_7;
  } else {
    let obj5 = {
      style: tmp3.picks,
      accessibilityRole: "button",
      accessibilityLabel: null,
      accessibilityValue: null,
      onPress: null,
      children: null,
    };
    const intl4 = tmp(1113).intl;
    obj5.accessibilityLabel = intl4.string(tmp4(2682)["788GGP"]);
    const obj6 = { text: null };
    const intl5 = tmp(1113).intl;
    const obj7 = { count: stateFromStoresArray.length };
    let items1 = [intl5.formatToPlainString(tmp4(2682).tQPcpe, obj7)];
    HermesBuiltin.arraySpread(
      substr.flatMap((item) => {
        closure_0 = item;
        const found = closure_1.find((id) => id.id === closure_0);
        let name;
        if (found != null) {
          name = found.name;
        }
        if (name == null) {
          name = [];
        }
        return name;
      }),
      1,
    );
    obj6.text = items1.join(", ");
    obj5.accessibilityValue = obj6;
    obj5.onPress = openPicker;
    const obj8 = {
      style: tmp3.picks,
      accessible: false,
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
      pointerEvents: "none",
      children: null,
    };
    const items2 = [
      substr.map((item, index) => {
        icon = item;
        const found = closure_1.find((id) => id.id === closure_0);
        let iconURL;
        if (found != null) {
          iconURL = found.getIconURL(128);
        }
        let tmp2 = iconURL;
        if (iconURL == null) {
          let coverURL;
          if (found != null) {
            coverURL = found.getCoverURL(128);
          }
          tmp2 = coverURL;
        }
        items = [icon.icon];
        let overlap = index > 0;
        if (overlap) {
          overlap = tmp6.overlap;
        }
        const obj = { style: items, children: null };
        items[1] = overlap;
        let tmp7 = null;
        if (index > 0) {
          const obj2 = { style: tmp6.ring };
          tmp7 = metroImportDefault(hasOwnProperty, obj2);
        }
        const items1 = [tmp7];
        if (null != tmp2) {
          const obj3 = { source: null, resizeMode: null, style: null, accessible: false };
          const obj4 = { uri: tmp2 };
          obj3.source = obj4;
          let str = "cover";
          if (null != iconURL) {
            str = "contain";
          }
          obj3.resizeMode = str;
          obj3.style = tmp6.image;
          let tmp14Result = metroImportDefault(FastImageDefault, obj3);
        } else {
          const obj5 = { size: "sm", color: nativeDefault.colors.ICON_SUBTLE };
          tmp14Result = metroImportDefault(GameControllerIcon.GameControllerIcon, obj5);
        }
        items1[1] = tmp14Result;
        obj.children = items1;
        return React5(hasOwnProperty, obj, item);
      }),
    ];
    let tmp18Result = diff > 0;
    if (tmp18Result) {
      const obj9 = { style: null, children: null };
      const items3 = [,];
      ({ icon: arr4[0], overlap: arr4[1] } = tmp3);
      obj9.style = items3;
      const obj10 = { style: tmp3.ring };
      const items4 = [closure_7(closure_5, obj10)];
      const obj11 = { style: null, children: null };
      const items5 = [,];
      ({ icon: arr6[0], overflowChip: arr6[1] } = tmp3);
      obj11.style = items5;
      const obj12 = { style: tmp3.overflowBacking };
      const items6 = [closure_7(closure_5, obj12), , ,];
      const obj13 = { style: tmp3.overflowBase };
      items6[1] = closure_7(closure_5, obj13);
      const obj14 = { style: tmp3.overflowFill };
      items6[2] = closure_7(closure_5, obj14);
      const obj15 = { variant: "body-sm/semibold", color: "text-default", lineClamp: 1, children: null };
      const intl = tmp(1113).intl;
      const obj16 = { count: diff };
      obj15.children = intl.formatToPlainString(tmp4(2682)["OxfP+s"], obj16);
      items6[3] = closure_7(tmp(5708).Text, obj15);
      obj11.children = items6;
      items4[1] = closure_8(closure_5, obj11);
      obj9.children = items4;
      tmp18Result = closure_8(closure_5, obj9);
    }
    items2[1] = tmp18Result;
    obj8.children = items2;
    obj5.children = closure_8(closure_5, obj8);
    tmp13Result = closure_7(closure_3, obj5);
    tmp8 = closure_7;
  }
  const obj17 = { style: tmp3.header, children: null };
  const obj18 = {
    variant: "heading-lg/semibold",
    color: "mobile-text-heading-primary",
    style: tmp3.title,
    lineClamp: 1,
    maxFontSizeMultiplier: 2,
    children: null,
  };
  const intl3 = tmp(1113).intl;
  obj18.children = intl3.string(_modDef2682.v010oN);
  const items7 = [tmp8(require("Text/Text").Heading, obj18), tmp13Result];
  obj17.children = items7;
  return closure_8(closure_5, obj17);
}
