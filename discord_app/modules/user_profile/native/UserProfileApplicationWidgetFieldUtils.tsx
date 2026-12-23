// discord_app/modules/user_profile/native/UserProfileApplicationWidgetFieldUtils.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import PlatformUtils from "../../../utils/PlatformUtils.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import useFontScale from "../../screen/native/useFontScale.tsx";
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const UserProfileApplicationWidgetSkeletons = TextSkeleton(15444);
const ApplicationWidgetMarkupUtils = TextSkeleton(15445);
require = fn;
function getPlainText(surrogate) {
  if (Array.isArray(surrogate)) {
    const mapped = surrogate.map(getPlainText);
    let str = mapped.join("");
  } else {
    if (typeof surrogate.surrogate === "string") {
      if ("" !== surrogate.surrogate) {
        str = surrogate.surrogate;
      }
    }
    if (typeof surrogate.content === "string") {
      str = surrogate.content;
    } else {
      str = "";
      if (null != surrogate.content) {
        str = getPlainText(surrogate.content);
      }
    }
  }
  return str;
}
get_ActivityIndicator = fn(17);
({ PixelRatio: c3, View: closure_4 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
let createStyles = fn(5396);
let obj2 = {
  fieldTextRow: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 },
  fieldIcon: { width: 16, height: 16 },
};
let closure_7 = createStyles.createStyles(obj2);
createStyles = fn(5396);
let closure_8 = createStyles.createStyles((paddingTop) => ({ text: { paddingTop, marginTop: -paddingTop } }));
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileApplicationWidgetFieldUtils.tsx");

export function useEmojiOverflowStyle(arg0) {
  const fontScale = useFontScale.useFontScale();
  let num = 0;
  if (obj2.isIOS()) {
    num = React3.roundToNearestPixel(Text_Text.TextStyleSheet[arg0].fontSize * fontScale * 0.25);
  }
  let text;
  if (num > 0) {
    text = closure_8(num).text;
  }
  return text;
}
export function formatDurationNarrow(result1) {
  let num = 0;
  if (Number.isFinite(result1)) {
    const _Math = Math;
    const _Math2 = Math;
    num = Math.max(0, Math.floor(result1));
  }
  const rounded = Math.floor(num / 3600000);
  const result = Math.floor(num / 60000) % 60;
  result1 = Math.floor(num / 1000) % 60;
  items = [];
  if (rounded > 0) {
    const intl = util.intl;
    const obj = { hours: rounded };
    items.push(intl.formatToPlainString(util.t.rhY1Rs, obj));
  }
  if (0 < result) {
    const intl2 = util.intl;
    const obj2 = { minutes: result };
    items.push(intl2.formatToPlainString(util.t["XIGt+W"], obj2));
  }
  let tmp10 = result1 > 0;
  if (0 >= result1) {
    tmp10 = 0 === items.length;
  }
  if (tmp10) {
    const intl3 = util.intl;
    const obj3 = { seconds: result1 };
    items.push(intl3.formatToPlainString(util.t.pyvjRp, obj3));
  }
  return items.join(" ");
}
export function FieldText(arg0) {
  ({ field, variant } = arg0);
  ({ color, skeletonWidthChars, disableInteraction } = arg0);
  const tmp = closure_7();
  let TextSkeleton = require;
  let obj = dependencyMap;
  const fontScale = useFontScale.useFontScale();
  let num = 0;
  if (obj3.isIOS()) {
    num = React3.roundToNearestPixel(Text_Text.TextStyleSheet[variant].fontSize * fontScale * 0.25);
  }
  if (num > 0) {
    const text = closure_8(num).text;
  }
  if ("hidden" === field.status) {
    return null;
  } else if ("skeleton" === field.status) {
    TextSkeleton = UserProfileApplicationWidgetSkeletons.TextSkeleton;
    obj = { variant, widthChars: skeletonWidthChars };
    let tmp15Result = hasOwnProperty(TextSkeleton, obj);
  } else {
    const obj4 = { style: tmp.fieldTextRow, children: null };
    const obj5 = { variant, color, lineClamp: 2, style: text, children: null };
    const TextSkeletonResult = ApplicationWidgetMarkupUtils;
    if (disableInteraction) {
      let result = TextSkeletonResult.parseApplicationWidgetTextToAST(field.text);
      const _Array = Array;
      if (Array.isArray(result)) {
        result = result.map(getPlainText);
        let str2 = result.join("");
      } else {
        if (typeof result.surrogate === "string") {
        }
        if (typeof result.content === "string") {
        } else {
          str2 = "";
          if (null != result.content) {
            const content = result.content;
            const _Array2 = Array;
            if (Array.isArray(content)) {
              const mapped = content.map(getPlainText);
              let str = mapped.join("");
            } else {
              if (typeof content.surrogate === "string") {
              }
              if (typeof content.content === "string") {
              } else {
                str = "";
                if (null != content.content) {
                  str = getPlainText(content.content);
                }
              }
            }
          }
        }
      }
    } else {
      const obj6 = { linkVariant: variant };
      obj5.children = TextSkeletonResult.parseApplicationWidgetText(field.text, obj6);
      items = [hasOwnProperty(Text_Text.Text, obj5)];
      let tmp17Result = null != field.icon;
      if (tmp17Result) {
        const obj7 = { source: null, style: null, resizeMode: "contain" };
        const obj8 = { uri: field.icon.url };
        obj7.source = obj8;
        obj7.style = tmp.fieldIcon;
        tmp17Result = hasOwnProperty(FastImageDefault, obj7);
      }
      items[1] = tmp17Result;
      obj4.children = items;
      tmp15Result = timestampProducer(React4, obj4);
    }
  }
  obj3 = PlatformUtils;
}
