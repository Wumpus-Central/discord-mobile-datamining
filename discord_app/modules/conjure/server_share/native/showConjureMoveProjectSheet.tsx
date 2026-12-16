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
  let selected;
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
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_0 = tmp2;
            closure_128_0 = undefined;
            dependencyMap = 1;
            c3 = 1;
            const obj5 = { value: _undefined(), done: false };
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
            tmp5(5740).hideActionSheet(title);
            const obj = tmp5(5740);
            const obj7 = { text: closure_128_0.message, variant: "success" };
            tmp5(6022).open(title, obj7);
            const _setTimeout = setTimeout;
            const timerId = setTimeout(() => closure_1_0.open(), 300);
            const obj2 = tmp5(6022);
          }
          c3 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp17) {
        c3 = tmp;
        throw tmp17;
      }
    }
  };
  const tmp = selected();
  let tmp4 = require("useConjureMoveProject")(onMakeCopy.projectId);
  ({ progress, run: c1 } = require("useConjureMoveProgress")(tmp4, null));
  ({ project, fromServer } = tmp4);
  const guilds = tmp4.guilds;
  const destination = tmp4.destination;
  ({ hint, pending } = tmp4);
  ({ error, pickDestination: c6 } = tmp4);
  const intl = onMakeCopy(fromServer[8]).intl;
  const stringResult = intl.string(require("../../intl/ConjureUntranslated.messages.js").wcTYHC);
  c7 = stringResult;
  const intl2 = onMakeCopy(fromServer[8]).intl;
  let stringResult1 = intl2.string(require("../../intl/ConjureUntranslated.messages.js")["4GZfkV"]);
  const tmp9 = destination === onMakeCopy(fromServer[6]).CONJURE_MOVE_PERSONAL;
  selected = tmp9;
  let found = guilds.find((id) => id.id === destination);
  if (found == null) {
    found = null;
  }
  let tmp11 = fromServer;
  if (!fromServer) {
    tmp11 = guilds.length > 0;
  }
  if (null != progress) {
    if (null != project) {
      let obj2 = { startExpanded: true, children: null };
      let obj3 = { style: tmp.progress, children: null };
      let obj4 = { project, title: null, subtitle: null, steps: null };
      ({ title: obj15.title, subtitle: obj15.subtitle, steps: obj15.steps } = progress);
      obj3.children = pending(tmp2(tmp3[13]), obj4);
      obj2.children = pending(destination, obj3);
      let tmp16Result2 = pending(tmp6(tmp3[12]).ActionSheet, obj2);
    }
    return tmp16Result2;
  }
  if (tmp9) {
    let obj5 = { IconComponent: tmp6(tmp3[15]).UserIcon };
    let tmp12 = pending(tmp6(tmp3[14]).TableRowIcon, obj5);
  } else if (null != found) {
    let obj = { guild: found, size: tmp6(tmp3[16]).GuildIconSizes.SMALL_32 };
    tmp12 = pending(tmp2(tmp3[16]), obj);
    const tmp2Result = tmp2(tmp3[16]);
  }
  if (null != project) {
    const intl4 = tmp6(tmp3[8]).intl;
    let obj6 = { projectName: project.name };
    let formatToPlainStringResult = intl4.formatToPlainString(tmp2(tmp3[9]).JkFQk4, obj6);
  } else {
    const intl3 = tmp6(tmp3[8]).intl;
    formatToPlainStringResult = intl3.string(tmp2(tmp3[9]).J9OF2X);
  }
  let obj7 = {
    header: pending(onMakeCopy(fromServer[17]).BottomSheetTitleHeader, { title: formatToPlainStringResult }),
    children: null,
  };
  const obj8 = { style: tmp.content, children: null };
  const intl5 = tmp6(tmp3[8]).intl;
  const tmp2Result2 = require("../../intl/ConjureUntranslated.messages.js");
  const obj9 = {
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
  items = [pending(onMakeCopy(fromServer[18]).Text, obj9), , , ,];
  const obj11 = { title: stringResult, helperText: null, hasIcons: null, children: null };
  if (tmp11) {
    let stringResult2 = hint;
  } else {
    const intl6 = tmp6(tmp3[8]).intl;
    stringResult2 = intl6.string(tmp2(tmp3[9]).NXvmoQ);
  }
  obj11.helperText = stringResult2;
  obj11.hasIcons = null != tmp12;
  const obj12 = { icon: tmp12, label: null, labelLineClamp: 1, arrow: true, disabled: null, onPress: null };
  if (!tmp9) {
    let name;
    if (found != null) {
      name = found.name;
    }
    if (name == null) {
      const intl7 = tmp6(tmp3[8]).intl;
      name = intl7.string(tmp2(tmp3[9])["UMvU+1"]);
    }
    stringResult1 = name;
  }
  obj12.label = stringResult1;
  let tmp23 = pending;
  if (!pending) {
    tmp23 = !tmp11;
  }
  obj12.disabled = tmp23;
  obj12.onPress = function pickFromList() {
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
  obj11.children = pending(onMakeCopy(fromServer[20]).TableRow, obj12);
  items[1] = pending(onMakeCopy(fromServer[19]).TableRowGroup, obj11);
  let tmp16Result = null;
  if (null != error) {
    const obj13 = {
      variant: "body-sm/medium",
      color: "text-feedback-critical",
      accessibilityRole: "alert",
      children: error,
    };
    tmp16Result = tmp16(tmp6(tmp3[18]).Text, obj13);
  }
  items[2] = tmp16Result;
  const obj14 = { variant: "primary", text: null, loading: null, disabled: null, onPress: null };
  const intl8 = tmp6(tmp3[8]).intl;
  obj14.text = intl8.string(require("../../intl/ConjureUntranslated.messages.js").EGt8GG);
  obj14.loading = pending;
  obj14.disabled = null == destination;
  obj14.onPress = function confirm() {
    const self = this;
    const apply = closure_11.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  };
  items[3] = pending(onMakeCopy(fromServer[22]).Button, obj14);
  const obj29 = { variant: "secondary", text: null, disabled: null, onPress: null };
  const intl9 = tmp6(tmp3[8]).intl;
  obj29.text = intl9.string(onMakeCopy(fromServer[8]).t["ETE/oC"]);
  obj29.disabled = pending;
  obj29.onPress = function onPress() {
    return _undefined(fromServer[10]).hideActionSheet(c7);
  };
  items[4] = pending(onMakeCopy(fromServer[22]).Button, obj29);
  obj8.children = items;
  obj7.children = c6(destination, obj8);
  tmp16Result2 = tmp16(tmp6(tmp3[12]).ActionSheet, obj7);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
ConjureMoveProjectSheet = "ConjureMoveProjectSheet";
const ConjureMoveProjectDestinationSheet = "ConjureMoveProjectDestinationSheet";
const createStyles = fn(5310);
let obj2 = { content: { gap: nativeDefault.space.PX_16 }, progress: null };
let obj3 = { gap: nativeDefault.space.PX_16 };
obj2.progress = { paddingBottom: nativeDefault.space.PX_16 };
let closure_9 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/server_share/native/showConjureMoveProjectSheet.tsx");

export default function showConjureMoveProjectSheet(arg0) {
  const obj2 = { key: ConjureMoveProjectSheet, content: null };
  const merged = Object.assign(arg0);
  obj2.content = hasOwnProperty(ConjureMoveProjectSheet, {});
  ActionSheetActionCreators.showActionSheet(obj2);
}
