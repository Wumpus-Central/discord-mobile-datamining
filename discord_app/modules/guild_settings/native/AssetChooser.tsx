// discord_app/modules/guild_settings/native/AssetChooser.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import native from "../../../design/void/native.tsx";
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import Pressables from "../../../design/void/Pressables/native/Pressables.tsx";
import AssetChooserGradientImage from "AssetChooserGradientImage.tsx";
import _modDef20539 from "../../../../_runtime/metro/20539__.js";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ View: closure_4, TouchableWithoutFeedback: hasOwnProperty, StyleSheet } = get_ActivityIndicator);
const UPLOAD_MEDIUM_SIZE = fn(1071).UPLOAD_MEDIUM_SIZE;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8, Fragment: closure_9 } = jsxProd);
const createStyles = fn(5242);
let obj2 = {
  assetWrapper: { width: "100%", alignItems: "center" },
  asset: null,
  assetImage: null,
  uploadIconWrapper: null,
  uploadIcon: null,
  remove: null,
};
let size = {
  width: "100%",
  height: 192,
  borderRadius: nativeDefault.radii.xs,
  overflow: "hidden",
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
};
obj2.asset = size;
let obj3 = {};
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj3.width = "100%";
obj3.height = 192;
obj2.assetImage = obj3;
const rect = {
  position: "absolute",
  bottom: 10,
  right: 10,
  shadowColor: nativeDefault.unsafe_rawColors.BLACK,
  shadowRadius: 10,
  shadowOffset: { height: 8, width: 0 },
  shadowOpacity: 0.2,
};
obj2.uploadIconWrapper = rect;
obj2.uploadIcon = { width: 16, height: 16 };
obj2.remove = { marginTop: 8, fontSize: 14, lineHeight: 18, color: nativeDefault.unsafe_rawColors.BLUE_345 };
let closure_10 = createStyles.createLegacyClassComponentStyles(obj2);
const PureComponent = noop.PureComponent;
class AssetChooser extends PureComponent {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    closure_129_0 = applyArgumentsResult;
    applyArgumentsResult.handleChooseAsset = closure_3(async () => {
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c3 = 2;
          if (0 === dependencyMap) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_129_0 = undefined;
              let base64;
              ({ size, onChooseAsset: closure_129_0 } = applyArgumentsResult.props);
              if (typeof size === "number") {
                const obj4 = { size };
                let tmp15 = obj4;
              } else {
                let obj5 = size;
                if (size == null) {
                  obj5 = { size };
                }
                tmp15 = obj5;
              }
              tmp2(dependencyMap[8]).openImagePicker(tmp15);
              dependencyMap = 1;
              c3 = 1;
              const obj6 = tmp2(dependencyMap[8]);
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            base64 = value.base64;
            if (null != base64) {
              if (closure_129_0 != null) {
                tmp10(base64);
              }
            }
            c3 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp17) {
          c3 = tmp;
          throw tmp17;
        }
      }
    });
    applyArgumentsResult.handleRemoveAsset = function handleRemoveAsset() {
      const onChooseAsset = applyArgumentsResult.props.onChooseAsset;
      if (onChooseAsset != null) {
        onChooseAsset(null);
      }
    };
    return applyArgumentsResult;
  }
}
const prototype = AssetChooser.prototype;
prototype["getSource"] = function getSource() {
  const rawSource = this.props.rawSource;
  if (null == rawSource) {
    return null;
  } else if (rawSource.startsWith("data:")) {
    const obj = { uri: rawSource };
    let tmpResult = obj;
  } else {
    tmpResult = tmp(tmp2, 192);
  }
};
prototype["render"] = function render() {
  const tmp = closure_10(this.context);
  const disabled = this.props.disabled;
  const source = this.getSource();
  const obj = {
    accessibilityRole: "button",
    accessibilityLabel: null,
    style: null,
    onPress: null,
    disabled: null,
    children: null,
  };
  const intl = util.intl;
  obj.accessibilityLabel = intl.string(util.t["MsUY/S"]);
  obj.style = tmp.assetWrapper;
  obj.onPress = this.handleChooseAsset;
  obj.disabled = disabled;
  const obj2 = { style: tmp.asset, children: null };
  if (null != source) {
    const obj3 = { source, style: tmp.assetImage };
    let tmp5Result = metroImportDefault(FastImageDefault, obj3);
  } else {
    const obj4 = { style: tmp.assetImage };
    tmp5Result = metroImportDefault(AssetChooserGradientImage.AssetChooserGradientImage, obj4);
  }
  items = [tmp5Result];
  let tmp5Result3 = null;
  if (!disabled) {
    const obj5 = { style: tmp.uploadIconWrapper, children: null };
    const obj6 = { style: tmp.uploadIcon, source: _modDef20539 };
    obj5.children = metroImportDefault(FastImageDefault, obj6);
    tmp5Result3 = metroImportDefault(React4, obj5);
  }
  items[1] = tmp5Result3;
  obj2.children = items;
  obj.children = React5(React4, obj2);
  const children = [metroImportDefault(Pressables.PressableOpacity, obj)];
  let tmp5Result4 = null;
  if (null != source) {
    tmp5Result4 = null;
    if (!disabled) {
      const obj7 = { accessibilityRole: "button", onPress: this.handleRemoveAsset, children: null };
      const obj8 = { style: tmp.remove, children: null };
      const intl2 = util.intl;
      obj8.children = intl2.string(util.t.N86XcP);
      obj7.children = metroImportDefault(native.LegacyText, obj8);
      tmp5Result4 = metroImportDefault(hasOwnProperty, obj7);
    }
  }
  children[1] = tmp5Result4;
  return React5(React6, { children });
};
AssetChooser.contextType = fn(5302).ThemeContext;
size = fn(2);
const result = size.fileFinishedImporting("modules/guild_settings/native/AssetChooser.tsx");

export default AssetChooser;
