// discord_app/modules/conjure/chat/native/ConjureProjectEventLine.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import ConjureMessageActionSheet from "ConjureMessageActionSheet.tsx";
import ConjureSelectedMentionDefault from "ConjureSelectedMention.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ConjureManagedCopyStore from "../../managed_copy/ConjureManagedCopyStore.tsx";

require = fn;
function renderMention(arg0, arg1, arg2) {
  closure_0 = arg0;
  const obj = {
    label: "@" + arg1,
    variant: "body-md/medium",
    onPress() {
      return ConjureMessageActionSheet.openMessageAuthorProfile(closure_0);
    },
  };
  return closure_7(ConjureSelectedMentionDefault, obj, arg2);
}
function BulletList(arg0) {
  ({ items, styles: require } = arg0);
  return closure_7(Stack_Stack.Stack, {
    spacing: 4,
    children: items.map((children, index) => {
      const obj = { style: closure_1_0.bulletRow, children: null };
      items = [
        metroImportDefault(Text_Text.Text, { variant: "body-md/normal", color: "text-muted", children: "\u2022" }),
        metroImportDefault(Text_Text.Text, {
          variant: "body-md/normal",
          color: "text-default",
          style: closure_1_0.bulletText,
          children,
        }),
      ];
      obj.children = items;
      return React5(View, obj, index);
    }),
  });
}
const View = fn(17).View;
const sendUserMessage = fn(8038).sendUserMessage;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8, Fragment: closure_9 } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  bulletRow: { flexDirection: "row", gap: nativeDefault.space.PX_8, paddingLeft: nativeDefault.space.PX_4 },
  bulletText: { flex: 1 },
  actions: { alignItems: "flex-start" },
};
let closure_10 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureProjectEventLine.tsx");

export default function ConjureProjectEventLine(projectId) {
  projectId = projectId.projectId;
  const askId = projectId.askId;
  ({ event, canSend } = projectId);
  if (canSend === undefined) {
    canSend = false;
  }
  const tmp = closure_10();
  const tmp4 = askId(19689)(projectId, event, renderMention);
  const tmp5 = askId(19658)(projectId, event, askId);
  items = [ConjureManagedCopyStore];
  const items1 = [projectId];
  const items2 = [askId, projectId];
  const stateFromStores = projectId(504).useStateFromStores(
    items,
    () => null != ConjureManagedCopyStore.getCopy(projectId),
    items1,
  );
  if ("voice_channel_pin" === event.type) {
    const obj2 = { projectId };
    return closure_7(tmp2(19691), obj2);
  } else if ("upstream_update_notice" === event.type) {
    const obj3 = { variant: "body-md/normal", color: "text-default", children: tmp4 };
    const items3 = [closure_7(tmp6(5925).Text, obj3), ,];
    const obj4 = { items: event.summary, styles: tmp };
    items3[1] = closure_7(BulletList, obj4);
    let tmp19Result = null;
    if (true !== event.auto_applied) {
      const obj5 = { style: tmp.actions, children: null };
      const obj6 = { variant: "secondary", size: "sm", text: null, disabled: null, onPress: null };
      let intl = tmp6(1114).intl;
      obj6.text = intl.string(tmp2(4499).jNjtpQ);
      obj6.disabled = !canSend;
      obj6.onPress = tmp8;
      obj5.children = closure_7(tmp6(5939).Button, obj6);
      tmp19Result = closure_7(View, obj5);
    }
    const obj7 = { spacing: 8, children: null };
    items3[2] = tmp19Result;
    obj7.children = items3;
    return closure_8(tmp6(5924).Stack, obj7);
  } else {
    if ("remixed" === event.type) {
      let tmp9 = true === event.copy;
      if (!tmp9) {
        tmp9 = stateFromStores;
      }
      let remixedEventBullets = tmp6(19689).getRemixedEventBullets(tmp9, event.conversion);
      const tmp6Result = tmp6(19689);
    } else {
      remixedEventBullets = [];
    }
    if ("remixed" === event.type) {
      if (remixedEventBullets.length > 0) {
        const obj8 = { spacing: 8, children: null };
        const obj9 = { variant: "body-md/normal", color: "text-default", children: tmp4 };
        const items4 = [closure_7(tmp6(5925).Text, obj9)];
        const obj10 = { items: remixedEventBullets, styles: tmp };
        items4[1] = closure_7(BulletList, obj10);
        obj8.children = items4;
        let tmp10Result = closure_8(tmp6(5924).Stack, obj8);
        let tmp14 = closure_7;
      }
      const items5 = [tmp10Result];
      let tmp14Result = null;
      if (null != tmp5) {
        const obj11 = {
          projectId,
          kind: "settings",
          request: tmp5.request,
          askId,
          onInputFocusChange: projectId.onInputFocusChange,
        };
        tmp14Result = tmp14(tmp2(19693), obj11);
      }
      const obj12 = { children: null };
      items5[1] = tmp14Result;
      obj12.children = items5;
      return closure_8(tmp11, obj12);
    }
    const obj13 = { variant: "body-md/normal", color: "text-default", children: tmp4 };
    tmp10Result = closure_7(tmp6(5925).Text, obj13);
    tmp14 = closure_7;
  }
  const obj = projectId(504);
}
