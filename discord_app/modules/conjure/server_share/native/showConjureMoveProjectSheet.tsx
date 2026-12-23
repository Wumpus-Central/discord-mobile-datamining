// discord_app/modules/conjure/server_share/native/showConjureMoveProjectSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import TableRowIcon from "../../../../design/components/TableRow/native/TableRowIcon.native.tsx";
import UserIcon from "../../../../design/components/Icon/native/redesign/generated/UserIcon.tsx";
import ConjureServerPickerSheetDefault from "../../shared/native/ConjureServerPickerSheet.tsx";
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
        return { value: "JSON", done: null };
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
            tmp5(5834).hideActionSheet(title);
            const obj = tmp5(5834);
            const obj7 = { text: closure_128_0.message, variant: "success" };
            tmp5(6116).open(title, obj7);
            const _setTimeout = setTimeout;
            const timerId = setTimeout(() => closure_1_0.open(), 300);
            const obj2 = tmp5(6116);
          }
          c3 = 3;
          return { value: "JSON", done: null };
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
  if (!fromServer) {
    fromServer = guilds.length > 0;
  }
  if (null != progress) {
    if (null != project) {
      let obj2 = { startExpanded: true, children: null };
      let obj3 = { style: tmp.progress, children: null };
      let obj4 = { project, title: null, subtitle: null, steps: null };
      ({ title: obj14.title, subtitle: obj14.subtitle, steps: obj14.steps } = progress);
      obj3.children = pending(tmp2(tmp3[13]), obj4);
      obj2.children = pending(destination, obj3);
      let tmp15Result2 = pending(tmp6(tmp3[12]).ActionSheet, obj2);
    }
    return tmp15Result2;
  }
  if (tmp9) {
    let obj5 = { IconComponent: tmp6(tmp3[15]).UserIcon };
    let tmp11 = pending(tmp6(tmp3[14]).TableRowIcon, obj5);
  } else if (null != found) {
    let obj = { guild: found, size: tmp6(tmp3[16]).GuildIconSizes.SMALL_32 };
    tmp11 = pending(tmp2(tmp3[16]), obj);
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
  const tmp17 = c6;
  const tmp18 = destination;
  const tmp5 = require("useConjureMoveProgress")(tmp4, null);
  items = [
    pending(onMakeCopy(fromServer[18]).Text, {
      variant: "body-md/normal",
      color: "text-default",
      children: require("conjureMoveProjectBody")(tmp4, function makeCopy() {
        if (!pending) {
          ActionSheetActionCreatorsDefault.hideActionSheet(ConjureMoveProjectSheet);
          onMakeCopy();
        }
      }),
    }),
    ,
    ,
    ,
  ];
  const obj10 = { title: stringResult, helperText: null, hasIcons: null, children: null };
  if (fromServer) {
    let stringResult2 = hint;
  } else {
    const intl5 = tmp6(tmp3[8]).intl;
    stringResult2 = intl5.string(tmp2(tmp3[9]).NXvmoQ);
  }
  obj10.helperText = stringResult2;
  obj10.hasIcons = null != tmp11;
  const obj11 = { icon: tmp11, label: null, labelLineClamp: 1, arrow: true, disabled: null, onPress: null };
  if (!tmp9) {
    let name;
    if (found != null) {
      name = found.name;
    }
    if (name == null) {
      const intl6 = tmp6(tmp3[8]).intl;
      name = intl6.string(tmp2(tmp3[9])["UMvU+1"]);
    }
    stringResult1 = name;
  }
  obj11.label = stringResult1;
  let tmp21 = pending;
  if (!pending) {
    tmp21 = !fromServer;
  }
  obj11.disabled = tmp21;
  obj11.onPress = function pickFromList() {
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
  obj10.children = pending(onMakeCopy(fromServer[21]).TableRow, obj11);
  items[1] = pending(onMakeCopy(fromServer[20]).TableRowGroup, obj10);
  let tmp15Result = null;
  if (null != error) {
    const obj12 = {
      variant: "body-sm/medium",
      color: "text-feedback-critical",
      accessibilityRole: "alert",
      children: error,
    };
    tmp15Result = tmp15(tmp6(tmp3[18]).Text, obj12);
  }
  items[2] = tmp15Result;
  const obj13 = { variant: "primary", text: null, loading: null, disabled: null, onPress: null };
  const intl7 = tmp6(tmp3[8]).intl;
  obj13.text = intl7.string(require("../../intl/ConjureUntranslated.messages.js").EGt8GG);
  obj13.loading = pending;
  obj13.disabled = null == destination;
  obj13.onPress = function confirm() {
    const self = this;
    const apply = closure_11.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  };
  items[3] = pending(onMakeCopy(fromServer[23]).Button, obj13);
  const obj27 = { variant: "secondary", text: null, disabled: null, onPress: null };
  const intl8 = tmp6(tmp3[8]).intl;
  obj27.text = intl8.string(onMakeCopy(fromServer[8]).t["ETE/oC"]);
  obj27.disabled = pending;
  obj27.onPress = function onPress() {
    return _undefined(fromServer[10]).hideActionSheet(c7);
  };
  items[4] = pending(onMakeCopy(fromServer[23]).Button, obj27);
  obj8.children = items;
  obj7.children = tmp17(tmp18, obj8);
  tmp15Result2 = tmp15(tmp6(tmp3[12]).ActionSheet, obj7);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
ConjureMoveProjectSheet = "ConjureMoveProjectSheet";
const ConjureMoveProjectDestinationSheet = "ConjureMoveProjectDestinationSheet";
const createStyles = fn(5398);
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
