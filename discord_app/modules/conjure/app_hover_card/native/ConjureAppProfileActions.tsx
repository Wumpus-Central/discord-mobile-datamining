// discord_app/modules/conjure/app_hover_card/native/ConjureAppProfileActions.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import openConjureHomeScreenDefault from "../../home/native/openConjureHomeScreen.tsx";
import openConjureShareSheetDefault from "../../share/native/openConjureShareSheet.tsx";
import openConjureSharedProjectRemixSheetDefault from "../../share/native/openConjureSharedProjectRemixSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const ConjureAppProfileActions = "ConjureAppProfileActions";
const createStyles = fn(5398);
let obj2 = {
  actions: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -nativeDefault.space.PX_4,
    rowGap: nativeDefault.space.PX_8,
  },
  action: null,
};
let obj3 = {
  flexDirection: "row",
  flexWrap: "wrap",
  marginHorizontal: -nativeDefault.space.PX_4,
  rowGap: nativeDefault.space.PX_8,
};
obj2.action = { flexGrow: 1, minWidth: "50%", maxWidth: "100%", paddingHorizontal: nativeDefault.space.PX_4 };
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/ConjureAppProfileActions.tsx");

export default function ConjureAppProfileActions(arg0) {
  ({ guildId: require, onClose: importDefault } = arg0);
  let ownerProject;
  ({ remixProject, editProject, linkRemix } = arg0);
  let tmp = closure_7();
  let stringResult = ownerProject;
  const tmp4 = require("useConjureAppProfileActions")(remixProject, editProject, linkRemix);
  ownerProject = tmp4.ownerProject;
  const copyProject = tmp4.copyProject;
  const copyTicket = tmp4.copyTicket;
  const hasConjureGuild = require("ConjureGuildExperiment").useHasConjureGuild(ConjureAppProfileActions, {
    autoTrackExposure: false,
  });
  const obj = require("ConjureGuildExperiment");
  if (!obj2.useIsConjureMobileEnabled(hasConjureGuild, ConjureAppProfileActions)) {
    return null;
  } else if (null != ownerProject) {
    const obj3 = { style: tmp.actions, children: null };
    const obj4 = { style: tmp.action, children: null };
    const obj5 = {
      variant: "secondary",
      size: "md",
      grow: true,
      icon: copyTicket(require("MagicWandIcon").MagicWandIcon, { size: "xs" }),
      text: null,
      onPress: null,
    };
    const intl2 = require("util").intl;
    obj5.text = intl2.string(require("util").t.bt75uw);
    obj5.onPress = function onPress() {
      closure_1_1();
      openConjureHomeScreenDefault(ownerProject.id, { entryPoint: "app_channel" });
    };
    obj4.children = copyTicket(require("components/Button/Button").Button, obj5);
    items = [copyTicket(copyProject, obj4)];
    const obj6 = { style: tmp.action, children: null };
    const obj7 = { variant: "secondary", size: "md", grow: true, text: null, onPress: null };
    const intl3 = require("util").intl;
    stringResult = intl3.string(require("util").t.RDE0Sc);
    obj7.text = stringResult;
    obj7.onPress = function onPress() {
      closure_1_1();
      openConjureShareSheetDefault({ projectId: ownerProject.id });
    };
    tmp = copyTicket(require("components/Button/Button").Button, obj7);
    obj6.children = tmp;
    items[1] = copyTicket(copyProject, obj6);
    obj3.children = items;
    let tmp9 = closure_5(copyProject, obj3);
  } else if (null != copyProject) {
    const obj8 = { style: tmp.actions, children: null };
    const obj9 = { style: tmp.action, children: null };
    const obj10 = { variant: "primary", size: "md", grow: true, text: null, onPress: null };
    const intl = require("util").intl;
    obj10.text = intl.string(require("../../intl/ConjureUntranslated.messages.js").XWgAfc);
    obj10.onPress = function onPress() {
      closure_1_1();
      openConjureSharedProjectRemixSheetDefault(copyProject, require, copyTicket);
    };
    obj9.children = copyTicket(require("components/Button/Button").Button, obj10);
    obj8.children = copyTicket(copyProject, obj9);
    tmp9 = copyTicket(copyProject, obj8);
  }
  obj2 = require("ConjureMobileExperiment");
}
