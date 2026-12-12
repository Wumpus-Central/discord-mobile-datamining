// discord_app/modules/conjure/publish/native/ConjurePublishDestinationSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;

require = fn;
function PublishDestinationSheet(arg0) {
  ({ options, onDone: require } = arg0);
  _slicedToArray = undefined;
  const tmp2 = _slicedToArray(noop.useState(options.selected_destination_id), 2);
  value = tmp2[0];
  const tmp4 = _slicedToArray(noop.useState(""), 2);
  const str = tmp4[0];
  const intl = require("util").intl;
  const stringResult = intl.string(value(str[7]).lJrOGW);
  const destinations = options.destinations;
  const found = destinations.find((id) => id.id === first);
  let needs_app_name;
  if (found != null) {
    needs_app_name = found.needs_app_name;
  }
  let tmp11 = true === needs_app_name;
  _slicedToArray = tmp11;
  let obj = {
    header: closure_6(require("BottomSheetTitleHeader").BottomSheetTitleHeader, { title: stringResult }),
    onDismiss() {
      return require(null);
    },
    children: null,
  };
  let obj2 = { style: closure_10().content, children: null };
  let obj3 = { hasIcons: false, value, onChange: tmp2[1], accessibilityLabel: stringResult, children: null };
  const destinations1 = options.destinations;
  obj3.children = destinations1.map((label) => {
    const id = label.id;
    return closure_1_6(require("TableRadioRow").TableRadioRow, { value: id, label: label.label }, id);
  });
  items = [closure_6(require("TableRadioGroup").TableRadioGroup, obj3), , ,];
  let tmp13Result = null;
  if (tmp11) {
    let app_name_label;
    if (found != null) {
      app_name_label = found.app_name_label;
    }
    if (app_name_label == null) {
      const intl2 = require("util").intl;
      app_name_label = intl2.string(tmp7(tmp6[7]).tufeL9);
    }
    const obj4 = { label: app_name_label, value: str, onChange: tmp4[1], placeholder: null, maxLength: null };
    let app_name_placeholder;
    if (found != null) {
      app_name_placeholder = found.app_name_placeholder;
    }
    if (app_name_placeholder == null) {
      app_name_placeholder = require("conjureExternalAppName").CONJURE_EXTERNAL_APP_NAME_PLACEHOLDER;
    }
    obj4.placeholder = app_name_placeholder;
    obj4.maxLength = require("conjureExternalAppName").CONJURE_EXTERNAL_APP_NAME_MAX_LENGTH;
    const items1 = [closure_6(require("TextInput").TextInput, obj4)];
    let app_name_hint;
    if (found != null) {
      app_name_hint = found.app_name_hint;
    }
    if (app_name_hint == null) {
      const intl3 = require("util").intl;
      app_name_hint = intl3.string(tmp7(tmp6[7]).sQiF4T);
    }
    const obj5 = { children: null };
    const obj6 = { variant: "body-sm/normal", color: "text-muted", children: app_name_hint };
    items1[1] = closure_6(require("Text/Text").Text, obj6);
    obj5.children = items1;
    tmp13Result = closure_8(closure_7, obj5);
  }
  items[1] = tmp13Result;
  const obj7 = { variant: "primary", text: null, disabled: null, onPress: null };
  const intl4 = require("util").intl;
  obj7.text = intl4.string(value(str[7]).zh1Izp);
  if (tmp11) {
    tmp11 = "" === str.trim();
  }
  obj7.disabled = tmp11;
  obj7.onPress = function onPress() {
    if (closure_3) {
      const obj2 = { destinationId, externalAppName: str.trim() };
      let obj = obj2;
    } else {
      obj = { destinationId };
    }
    require(obj);
    ActionSheetActionCreatorsDefault.hideActionSheet(ConjurePublishDestinationSheet);
  };
  items[2] = closure_6(require("components/Button/Button").Button, obj7);
  const obj8 = { variant: "secondary", text: null, onPress: null };
  const intl5 = require("util").intl;
  obj8.text = intl5.string(value(str[7]).y83r6D);
  obj8.onPress = function onPress() {
    require(null);
    ActionSheetActionCreatorsDefault.hideActionSheet(ConjurePublishDestinationSheet);
  };
  items[3] = closure_6(require("components/Button/Button").Button, obj8);
  obj2.children = items;
  obj.children = closure_8(View, obj2);
  return closure_6(require("ActionSheet").ActionSheet, obj);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, Fragment: metroImportDefault, jsxs: closure_8 } = jsxProd);
const ConjurePublishDestinationSheet = "ConjurePublishDestinationSheet";
const createStyles = fn(5244);
let obj2 = { content: { gap: nativeDefault.space.PX_16 } };
let closure_10 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePublishDestinationSheet.tsx");

export default function showConjurePublishDestinationSheet(options) {
  return new Promise((onDone) => {
    const obj2 = {
      key: ConjurePublishDestinationSheet,
      content: timestampProducer(PublishDestinationSheet, { options, onDone }),
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  });
}
