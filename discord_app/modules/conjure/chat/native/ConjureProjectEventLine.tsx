// discord_app/modules/conjure/chat/native/ConjureProjectEventLine.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import useConjureRemixSettingsRequestDefault from "../../remix/useConjureRemixSettingsRequest.tsx";
import ConjureMessageActionSheet from "ConjureMessageActionSheet.tsx";
import ConjureSelectedMentionDefault from "ConjureSelectedMention.tsx";
import useConjureProjectEventLineDefault from "../useConjureProjectEventLine.tsx";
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
  return closure_5(ConjureSelectedMentionDefault, obj, arg2);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6, Fragment: metroImportDefault } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  bulletRow: { flexDirection: "row", gap: nativeDefault.space.PX_8, paddingLeft: nativeDefault.space.PX_4 },
  bulletText: { flex: 1 },
};
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureProjectEventLine.tsx");

export default function ConjureProjectEventLine(projectId) {
  projectId = projectId.projectId;
  ({ askId, event } = projectId);
  importDefault = closure_8();
  const tmp3 = useConjureProjectEventLineDefault(projectId, event, renderMention);
  const tmp4 = useConjureRemixSettingsRequestDefault(projectId, event, askId);
  projectId(504);
  [][0] = projectId;
  if ("voice_channel_pin" === event.type) {
    const obj2 = { projectId };
    let tmp16Result2 = closure_5(tmp(19676), obj2);
  } else {
    if ("remixed" === event.type) {
      const obj3 = { variant: "body-md/normal", color: "text-default", children: tmp3 };
      items = [closure_5(tmp5(5925).Text, obj3)];
      let tmp12 = true === event.copy;
      if (!tmp12) {
        tmp12 = tmp7;
      }
      const obj4 = { spacing: 8, children: null };
      const obj5 = { spacing: 4, children: null };
      const remixedEventBullets = tmp5(19674).getRemixedEventBullets(tmp12);
      obj5.children = remixedEventBullets.map((children, index) => {
        const obj = { style: closure_1.bulletRow, children: null };
        items = [
          hasOwnProperty(Text_Text.Text, { variant: "body-md/normal", color: "text-muted", children: "\u2022" }),
          hasOwnProperty(Text_Text.Text, {
            variant: "body-md/normal",
            color: "text-default",
            style: closure_1.bulletText,
            children,
          }),
        ];
        obj.children = items;
        return timestampProducer(View, obj, index);
      });
      items[1] = closure_5(tmp5(5924).Stack, obj5);
      obj4.children = items;
      let tmp16Result = closure_6(tmp5(5924).Stack, obj4);
      let tmp10 = closure_5;
      const tmp5Result = tmp5(19674);
    } else {
      let obj = { variant: "body-md/normal", color: "text-default", children: tmp3 };
      tmp16Result = closure_5(tmp5(5925).Text, obj);
      tmp10 = closure_5;
    }
    const items1 = [tmp16Result];
    let tmp10Result = null;
    if (null != tmp4) {
      const obj6 = {
        projectId,
        kind: "settings",
        request: tmp4.request,
        askId,
        onInputFocusChange: projectId.onInputFocusChange,
      };
      tmp10Result = tmp10(tmp(19678), obj6);
    }
    const obj7 = { children: null };
    items1[1] = tmp10Result;
    obj7.children = items1;
    tmp16Result2 = closure_6(closure_7, obj7);
  }
  return tmp16Result2;
}
