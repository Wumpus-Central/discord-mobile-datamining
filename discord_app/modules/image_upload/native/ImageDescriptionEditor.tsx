// discord_app/modules/image_upload/native/ImageDescriptionEditor.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import ModalStackNavigatorDefault from "../../main_tabs_v2/native/utils/ModalStackNavigator.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const require = fn;
class ImageDescriptionEditor {
  constructor(arg0) {
    ({ source, initialValue, onSave } = global);
    closure_1 = undefined;
    closure_2 = undefined;
    closure_3 = undefined;
    tmp = closure_11();
    tmp2 = closure_1;
    tmp3 = closure_2;
    ({ width, height } = source);
    num = 1;
    tmp4 = closure_1(closure_2[7])({ ignoreKeyboard: true });
    if (null != width) {
      num = 1;
      if (null != height) {
        num2 = 0;
        num = 1;
        if (0 !== width) {
          num = 1;
          if (0 !== height) {
            num = width / height;
          }
        }
      }
    }
    obj = closure_4;
    if (initialValue == null) {
      initialValue = "";
    }
    tmp5 = closure_3(closure_4.useState(initialValue), 2);
    first = tmp5[0];
    closure_1 = first;
    closure_2 = obj.useRef(first);
    ref = obj.useRef(null);
    ref1 = obj.useRef(null);
    obj2 = onSave(tmp3[8]);
    navigation = obj2.useNavigation();
    closure_3 = navigation;
    insets = tmp2(tmp3[9])({ includeKeyboardHeight: true }).insets;
    obj1 = { insets, inputs: null, scrollViewRef: ref1 };
    items = [];
    items[0] = { ref, offset: { type: "toBottom" } };
    obj1.inputs = items;
    tmp10 = tmp2(tmp3[10])(obj1);
    items1 = [];
    items1[0] = first;
    effect = obj.useEffect(() => {
      closure_2.current = current;
    }, items1);
    items2 = [,];
    items2[0] = onSave;
    items2[1] = navigation;
    effect1 = obj.useEffect(() => {
      navigation.setOptions({
        headerRight(arg0) {
          const intl = onSave(1113).intl;
          const renderHeaderTextButton = onSave(9089).getRenderHeaderTextButton(
            intl.string(onSave(1113).t["R3BPH+"]),
            () => {
              closure_1_0(ref.current);
            },
          );
          const merged = Object.assign(arg0);
          return renderHeaderTextButton({});
        },
      });
    }, items2);
    obj10 = { ref: ref1, style: tmp.contentContainer, contentContainerStyle: null, children: null };
    obj11 = { padding: tmp2(tmp3[6]).space.PX_16, paddingBottom: insets.bottom + tmp2(tmp3[6]).space.PX_16 };
    obj10.contentContainerStyle = obj11;
    obj12 = { style: tmp.imageContainer, children: null };
    obj13 = { style: null, source: { uri: source.uri } };
    items3 = [,];
    items3[0] = tmp.image;
    items3[1] = { aspectRatio: num, maxHeight: tmp4.height / 2 };
    obj13.style = items3;
    obj12.children = jsx(Image, obj13);
    items4 = [,];
    items4[0] = jsx(View, obj12);
    obj14 = {
      ref,
      containerStyle: null,
      label: null,
      placeholder: null,
      value: null,
      onChange: null,
      placeholderTextColor: null,
      maxLength: null,
      autoFocus: true,
    };
    obj15 = { paddingTop: tmp2(tmp3[6]).space.PX_16 };
    obj14.containerStyle = obj15;
    intl = onSave(tmp3[12]).intl;
    obj14.label = intl.string(onSave(tmp3[12]).t.eOB2eR);
    intl2 = onSave(tmp3[12]).intl;
    obj14.placeholder = intl2.string(onSave(tmp3[12]).t.RNH1jn);
    obj14.value = first;
    obj14.onChange = tmp5[1];
    obj14.placeholderTextColor = tmp.placeholderText.color;
    obj14.maxLength = closure_8;
    items4[1] = jsx(onSave(tmp3[13]).TextArea, obj14);
    obj10.children = items4;
    return jsxs(ScrollView, obj10);
  }
}
get_ActivityIndicator = fn(17);
({ View: hasOwnProperty, Image: closure_6, ScrollView: metroImportDefault } = get_ActivityIndicator);
const React5 = fn(11523).MAX_ATTACHMENT_DESCRIPTION_LENGTH;
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
const createStyles = fn(5244);
let obj2 = {
  contentContainer: { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW },
  imageContainer: null,
  image: null,
  placeholderText: null,
};
let obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
obj2.imageContainer = { alignItems: "center", borderRadius: nativeDefault.radii.sm };
let size = { width: "100%", resizeMode: "contain", height: "t", borderRadius: nativeDefault.radii.sm };
obj2.image = size;
let obj4 = { alignItems: "center", borderRadius: nativeDefault.radii.sm };
obj2.placeholderText = { color: nativeDefault.colors.TEXT_MUTED };
let closure_11 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/image_upload/native/ImageDescriptionEditor.tsx");

export default ImageDescriptionEditor;
export function ImageDescriptionModal(arg0) {
  _require = arg0;
  const obj = { screenKey: "addImageDescriptionModal", title: null, render: null };
  const intl = require("util").intl;
  obj.title = intl.string(require("util").t["5S2AK+"]);
  obj.render = function render() {
    const merged = Object.assign(closure_0);
    return React6(ImageDescriptionEditor, {});
  };
  return closure_9(ModalStackNavigatorDefault, obj);
}
