// discord_app/modules/conjure/discord_access/native/ConjureDiscordAccessCard.tsx
import util from "../../../../intl/index.native.tsx";
import _modDef4381 from "../../intl/ConjureUntranslated.messages.js";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import ConjureNativeCardSurfaceDefault from "../../shared/native/ConjureNativeCardSurface.tsx";
import useConjureDiscordAccessCardDefault from "../useConjureDiscordAccessCard.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/discord_access/native/ConjureDiscordAccessCard.tsx");

export default function ConjureDiscordAccessCard(arg0) {
  ({ projectId, request } = arg0);
  ({ current, onReply } = arg0);
  ({ answer, actions, error } = useConjureDiscordAccessCardDefault(projectId, request, current, onReply));
  if ("allowed" === answer) {
    const intl3 = util.intl;
    let stringResult = intl3.string(_modDef4381["3uwqln"]);
  } else if ("declined" === answer) {
    const intl2 = util.intl;
    stringResult = intl2.string(_modDef4381["7xEld5"]);
  } else {
    stringResult = null;
    if (tmp4) {
      const intl = util.intl;
      stringResult = intl.string(_modDef4381.h9mXYY);
    }
  }
  const tmp3 = useConjureDiscordAccessCardDefault(projectId, request, current, onReply);
  const obj = { variant: "body-sm/semibold", color: "text-muted", children: null };
  const intl4 = util.intl;
  obj.children = intl4.string(_modDef4381["6dsBR+"]);
  items = [React3(Text_Text.Text, obj), , , , , ,];
  let tmp9Result = null;
  if (null != request.note) {
    tmp9Result = null;
    if ("" !== request.note) {
      const obj2 = { variant: "body-md/medium", color: "text-default", children: request.note };
      tmp9Result = React3(Text_Text.Text, obj2);
    }
  }
  items[1] = tmp9Result;
  const obj3 = { variant: "body-sm/normal", color: "text-default", children: null };
  const intl5 = util.intl;
  obj3.children = intl5.string(_modDef4381.VKVKOD);
  items[2] = React3(Text_Text.Text, obj3);
  const obj4 = { variant: "body-sm/normal", color: "text-muted", children: null };
  const intl6 = util.intl;
  obj4.children = intl6.string(_modDef4381["/dd3Tc"]);
  items[3] = React3(Text_Text.Text, obj4);
  let tmp11Result = null;
  if (null != actions) {
    const obj5 = { direction: "vertical", spacing: 8, children: null };
    const obj8 = { text: null, variant: "primary", loading: null, disabled: null, onPress: null };
    const intl7 = util.intl;
    obj8.text = intl7.string(_modDef4381.O3neW5);
    ({ pending: obj6.loading, pending: obj6.disabled, allow: obj6.onPress } = actions);
    const items1 = [React3(components_Button_Button.Button, obj8)];
    const obj9 = { text: null, variant: "secondary", disabled: null, onPress: null };
    const intl8 = util.intl;
    obj9.text = intl8.string(_modDef4381["2z/MBc"]);
    ({ pending: obj7.disabled, decline: obj7.onPress } = actions);
    items1[1] = React3(components_Button_Button.Button, obj9);
    obj5.children = items1;
    tmp11Result = React4(Stack_Stack.Stack, obj5);
  }
  items[4] = tmp11Result;
  let tmp9Result3 = null;
  if (null != error) {
    const obj10 = { variant: "body-sm/normal", color: "text-feedback-critical", children: error };
    tmp9Result3 = React3(Text_Text.Text, obj10);
  }
  items[5] = tmp9Result3;
  let tmp9Result4 = null;
  if (null != stringResult) {
    const obj19 = { variant: "body-sm/normal", color: "text-muted", children: stringResult };
    tmp9Result4 = React3(Text_Text.Text, obj19);
  }
  const tmpResult = ConjureNativeCardSurfaceDefault;
  items[6] = tmp9Result4;
  return React3(tmpResult, {
    children: React4(Stack_Stack.Stack, { direction: "vertical", spacing: 8, children: items }),
  });
}
