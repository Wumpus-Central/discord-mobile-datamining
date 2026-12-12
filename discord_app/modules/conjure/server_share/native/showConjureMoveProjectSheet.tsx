// discord_app/modules/conjure/server_share/native/showConjureMoveProjectSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import TableRowIcon from "../../../../design/components/TableRow/native/TableRowIcon.native.tsx";
import ConjureServerPickerSheetDefault from "../../shared/native/ConjureServerPickerSheet.tsx";
import UserIcon from "../../../../design/components/Icon/native/redesign/generated/UserIcon.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;

require = fn;
function ConjureMoveProjectSheet(onMakeCopy) {
  onMakeCopy = onMakeCopy.onMakeCopy;
  importDefault = undefined;
  fromServer = undefined;
  pending = undefined;
  c6 = undefined;
  closure_11 = async function _confirm() {
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: "JSON" };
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
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_0 = tmp2;
            closure_128_0 = undefined;
            dependencyMap = 1;
            c3 = 1;
            const obj5 = { value: importDefault.submit(), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          closure_128_0 = value;
          if (null != closure_128_0) {
            tmp5(5671).hideActionSheet(title);
            const obj = tmp5(5671);
            const obj7 = { text: closure_128_0.message, variant: "success" };
            tmp5(5953).open(title, obj7);
            const _setTimeout = setTimeout;
            const timerId = setTimeout(closure_128_0.open, 300);
            const obj2 = tmp5(5953);
          }
          c3 = 3;
          return { value: "JSON", done: "JSON" };
        }
      } catch (tmp18) {
        c3 = tmp;
        throw tmp18;
      }
    }
  };
  let tmp4 = require("useConjureMoveProject")(onMakeCopy.projectId);
  importDefault = tmp4;
  ({ project, fromServer } = tmp4);
  const guilds = tmp4.guilds;
  const destination = tmp4.destination;
  ({ hint, pending } = tmp4);
  ({ error, pickDestination: c6 } = tmp4);
  const intl = onMakeCopy(fromServer[7]).intl;
  const stringResult = intl.string(require("../../intl/ConjureUntranslated.messages.js").wcTYHC);
  c7 = stringResult;
  const intl2 = onMakeCopy(fromServer[7]).intl;
  let stringResult1 = intl2.string(require("../../intl/ConjureUntranslated.messages.js")["4GZfkV"]);
  const tmp8 = destination === onMakeCopy(fromServer[6]).CONJURE_MOVE_PERSONAL;
  const selected = tmp8;
  let found = guilds.find((id) => id.id === destination);
  if (found == null) {
    found = null;
  }
  let tmp10 = fromServer;
  if (!fromServer) {
    tmp10 = guilds.length > 0;
  }
  if (tmp8) {
    let obj2 = { IconComponent: tmp5(tmp3[12]).UserIcon };
    let tmp11 = pending(tmp5(tmp3[11]).TableRowIcon, obj2);
  } else if (null != found) {
    let obj = { guild: found, size: tmp5(tmp3[13]).GuildIconSizes.SMALL_32 };
    tmp11 = pending(tmp2(tmp3[13]), obj);
    const tmp2Result = tmp2(tmp3[13]);
  }
  if (null != project) {
    const intl4 = tmp5(tmp3[7]).intl;
    let obj3 = { projectName: project.name };
    let formatToPlainStringResult = intl4.formatToPlainString(tmp2(tmp3[8]).JkFQk4, obj3);
  } else {
    const intl3 = tmp5(tmp3[7]).intl;
    formatToPlainStringResult = intl3.string(tmp2(tmp3[8]).J9OF2X);
  }
  let obj4 = {
    header: pending(onMakeCopy(fromServer[15]).BottomSheetTitleHeader, { title: formatToPlainStringResult }),
    children: null,
  };
  let obj5 = { style: selected().content, children: null };
  const intl5 = tmp5(tmp3[7]).intl;
  const tmp2Result2 = require("../../intl/ConjureUntranslated.messages.js");
  let obj6 = {
    variant: "body-md/normal",
    color: "text-default",
    children: intl5.format(fromServer ? tmp2Result2.CYYB01 : tmp2Result2.Tm08Vx, {
      onMakeCopy: function makeCopy() {
        if (!pending) {
          ActionSheetActionCreatorsDefault.hideActionSheet(ConjureMoveProjectSheet);
          onMakeCopy();
        }
      },
    }),
  };
  items = [pending(onMakeCopy(fromServer[16]).Text, obj6), , , ,];
  const obj8 = { title: stringResult, helperText: null, hasIcons: null, children: null };
  if (tmp10) {
    let stringResult2 = hint;
  } else {
    const intl6 = tmp5(tmp3[7]).intl;
    stringResult2 = intl6.string(tmp2(tmp3[8]).NXvmoQ);
  }
  obj8.helperText = stringResult2;
  obj8.hasIcons = null != tmp11;
  const obj9 = { icon: tmp11, label: null, labelLineClamp: 1, arrow: true, disabled: null, onPress: null };
  if (!tmp8) {
    let name;
    if (found != null) {
      name = found.name;
    }
    if (name == null) {
      const intl7 = tmp5(tmp3[7]).intl;
      name = intl7.string(tmp2(tmp3[8])["UMvU+1"]);
    }
    stringResult1 = name;
  }
  obj9.label = stringResult1;
  let tmp22 = pending;
  if (!pending) {
    tmp22 = !tmp10;
  }
  obj9.disabled = tmp22;
  obj9.onPress = function pickFromList() {
    const obj2 = { key: ConjureMoveProjectDestinationSheet, stackingBehavior: "stack", content: null };
    const obj3 = {
      sheetKey: ConjureMoveProjectDestinationSheet,
      title,
      guilds,
      selectedGuildId: null,
      onPick: null,
      otherOption: null,
    };
    let id;
    const obj = ActionSheetActionCreators;
    if (found != null) {
      id = found.id;
    }
    obj3.selectedGuildId = id;
    obj3.onPick = function onPick(id) {
      return closure_1_6(id.id);
    };
    let tmp6;
    if (fromServer) {
      const obj4 = { label: stringResult1, icon: null, selected: null, onPick: null };
      const obj5 = { IconComponent: UserIcon.UserIcon };
      obj4.icon = hasOwnProperty(TableRowIcon.TableRowIcon, obj5);
      obj4.selected = selected;
      obj4.onPick = function onPick() {
        return closure_1_6(onMakeCopy(fromServer[6]).CONJURE_MOVE_PERSONAL);
      };
      tmp6 = obj4;
    }
    obj3.otherOption = tmp6;
    obj2.content = hasOwnProperty(ConjureServerPickerSheetDefault, obj3);
    obj.showActionSheet(obj2);
  };
  obj8.children = pending(onMakeCopy(fromServer[18]).TableRow, obj9);
  items[1] = pending(onMakeCopy(fromServer[17]).TableRowGroup, obj8);
  let tmp15Result = null;
  if (null != error) {
    const obj10 = {
      variant: "body-sm/medium",
      color: "text-feedback-critical",
      accessibilityRole: "alert",
      children: error,
    };
    tmp15Result = tmp15(tmp5(tmp3[16]).Text, obj10);
  }
  items[2] = tmp15Result;
  const obj11 = { variant: "primary", text: null, loading: null, disabled: null, onPress: null };
  const intl8 = tmp5(tmp3[7]).intl;
  obj11.text = intl8.string(require("../../intl/ConjureUntranslated.messages.js").EGt8GG);
  obj11.loading = pending;
  obj11.disabled = null == destination;
  obj11.onPress = function confirm() {
    const self = this;
    const apply = closure_11.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  };
  items[3] = pending(onMakeCopy(fromServer[20]).Button, obj11);
  const obj12 = { variant: "secondary", text: null, disabled: null, onPress: null };
  const intl9 = tmp5(tmp3[7]).intl;
  obj12.text = intl9.string(onMakeCopy(fromServer[7]).t["ETE/oC"]);
  obj12.disabled = pending;
  obj12.onPress = function onPress() {
    return closure_1(fromServer[9]).hideActionSheet(c7);
  };
  items[4] = pending(onMakeCopy(fromServer[20]).Button, obj12);
  obj5.children = items;
  obj4.children = c6(destination, obj5);
  return pending(onMakeCopy(fromServer[14]).ActionSheet, obj4);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
ConjureMoveProjectSheet = "ConjureMoveProjectSheet";
const ConjureMoveProjectDestinationSheet = "ConjureMoveProjectDestinationSheet";
const createStyles = fn(5244);
let obj2 = { content: { gap: nativeDefault.space.PX_16 } };
let closure_9 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/server_share/native/showConjureMoveProjectSheet.tsx");

export default function showConjureMoveProjectSheet(arg0) {
  const obj2 = { key: ConjureMoveProjectSheet, content: null };
  const merged = Object.assign(arg0);
  obj2.content = hasOwnProperty(ConjureMoveProjectSheet, {});
  ActionSheetActionCreators.showActionSheet(obj2);
}
