// discord_app/modules/waterwheels/discover/native/WaterwheelsDiscoverHeader.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef2711 from "../../Waterwheels.messages.js";
import HapticUtils from "../../../haptics/HapticUtils.native.tsx";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import GameControllerIcon from "../../../../design/components/Icon/native/redesign/generated/GameControllerIcon.tsx";
import useGameRecordsDefault from "../../../games/hooks/useGameRecords.tsx";
import useWaterwheelsDiscoverFeedDefault from "useWaterwheelsDiscoverFeed.tsx";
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
({ Pressable: c3, View: closure_4 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const PX_32 = nativeDefault.space.PX_32;
const createStyles = fn(5154);
let obj2 = {
  header: {
    height: nativeDefault.space.PX_64,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingVertical: nativeDefault.space.PX_4,
    borderBottomWidth: 1,
    borderBottomColor: nativeDefault.colors.BORDER_SUBTLE,
  },
  title: { flexShrink: 1 },
  picks: null,
  icon: null,
  overlap: null,
  image: null,
  placeholder: null,
};
let obj3 = {
  height: nativeDefault.space.PX_64,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingVertical: nativeDefault.space.PX_4,
  borderBottomWidth: 1,
  borderBottomColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj2.picks = {
  minWidth: nativeDefault.space.PX_48,
  minHeight: nativeDefault.space.PX_48,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "flex-end",
};
let size = {
  width: PX_32,
  height: PX_32,
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
};
obj2.icon = size;
obj2.overlap = { marginLeft: -nativeDefault.space.PX_12 };
obj2.image = { width: PX_32, height: PX_32 };
const size1 = {
  width: PX_32,
  height: PX_32,
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.placeholder = size1;
let closure_8 = createStyles.createStyles(obj2);
size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverHeader.tsx");

export default function WaterwheelsDiscoverHeader() {
  const tmp = closure_8();
  _require = tmp;
  items = [InterestPickerSessionStore];
  const stateFromStoresArray = require("initialize").useStateFromStoresArray(items, () => picks.getPicks());
  importDefault = useGameRecordsDefault(stateFromStoresArray);
  let num = 4;
  if (stateFromStoresArray.length > 4) {
    num = 3;
  }
  const substr = stateFromStoresArray.slice(0, num);
  const diff = stateFromStoresArray.length - substr.length;
  if ("loading" === useWaterwheelsDiscoverFeedDefault(true).status) {
    let obj2 = { style: tmp.placeholder, accessible: false };
    let tmp13Result2 = closure_6(closure_4, obj2);
    let tmp8 = closure_6;
  } else if (0 === stateFromStoresArray.length) {
    let obj3 = { variant: "secondary", size: "sm", text: null, icon: null, onPress: null };
    const intl2 = tmp2(1112).intl;
    obj3.text = intl2.string(tmp4(2711).SCFT8N);
    obj3.icon = closure_6(tmp2(7824).GameControllerIcon, { size: "sm" });
    obj3.onPress = openPicker;
    tmp13Result2 = closure_6(tmp2(5686).Button, obj3);
    tmp8 = closure_6;
  } else {
    let obj4 = {
      style: tmp.picks,
      accessibilityRole: "button",
      accessibilityLabel: null,
      accessibilityValue: null,
      onPress: null,
      children: null,
    };
    const intl4 = tmp2(1112).intl;
    obj4.accessibilityLabel = intl4.string(tmp4(2711)["788GGP"]);
    const obj5 = { text: null };
    const intl5 = tmp2(1112).intl;
    const obj6 = { count: stateFromStoresArray.length };
    const items1 = [intl5.formatToPlainString(tmp4(2711).tQPcpe, obj6)];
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
    obj5.text = items1.join(", ");
    obj4.accessibilityValue = obj5;
    obj4.onPress = openPicker;
    const obj7 = {
      style: tmp.picks,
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
        if (null != tmp2) {
          const obj2 = { source: null, resizeMode: null, style: null, accessible: false };
          const obj3 = { uri: tmp2 };
          obj2.source = obj3;
          let str = "cover";
          if (null != iconURL) {
            str = "contain";
          }
          obj2.resizeMode = str;
          obj2.style = tmp6.image;
          let tmp4Result = timestampProducer(FastImageDefault, obj2);
        } else {
          const obj4 = { size: "sm", color: nativeDefault.colors.ICON_SUBTLE };
          tmp4Result = timestampProducer(GameControllerIcon.GameControllerIcon, obj4);
        }
        obj.children = tmp4Result;
        return timestampProducer(React4, obj, item);
      }),
    ];
    let tmp13Result = diff > 0;
    if (tmp13Result) {
      const obj8 = { style: null, children: null };
      const items3 = [,];
      ({ icon: arr4[0], overlap: arr4[1] } = tmp);
      obj8.style = items3;
      const obj9 = { variant: "body-sm/semibold", color: "text-default", lineClamp: 1, children: null };
      const intl = tmp2(1112).intl;
      const obj10 = { count: diff };
      obj9.children = intl.formatToPlainString(tmp4(2711)["OxfP+s"], obj10);
      obj8.children = closure_6(tmp2(5672).Text, obj9);
      tmp13Result = closure_6(closure_4, obj8);
    }
    items2[1] = tmp13Result;
    obj7.children = items2;
    obj4.children = closure_7(closure_4, obj7);
    tmp13Result2 = closure_6(closure_3, obj4);
    tmp8 = closure_6;
  }
  const obj11 = { style: tmp.header, children: null };
  const obj12 = {
    variant: "heading-lg/semibold",
    color: "mobile-text-heading-primary",
    style: tmp.title,
    lineClamp: 1,
    children: null,
  };
  const intl3 = tmp2(1112).intl;
  obj12.children = intl3.string(_modDef2711.v010oN);
  const items4 = [tmp8(require("Text/Text").Heading, obj12), tmp13Result2];
  obj11.children = items4;
  return closure_7(closure_4, obj11);
}
