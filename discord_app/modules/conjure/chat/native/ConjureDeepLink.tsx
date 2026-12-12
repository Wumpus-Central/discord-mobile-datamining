// discord_app/modules/conjure/chat/native/ConjureDeepLink.tsx
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import conjureFileMentions from "../conjureFileMentions.tsx";
import useConjureDeepLinkActionDefault from "../../destinations/useConjureDeepLinkAction.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureDeepLink.tsx");

export default function ConjureDeepLink(label) {
  label = label.label;
  const context = noop.useContext(conjureFileMentions.ConjureFileMentionProjectContext);
  const tmp4 = useConjureDeepLinkActionDefault(context, label.target);
  let tmp5 = null;
  if ("hidden" !== tmp4.status) {
    let tmp7Result = label;
    if ("unavailable" !== tmp4.status) {
      let str2 = "text-link";
      if (true === tmp4.muted) {
        str2 = "text-muted";
      }
      const obj = { variant: "body-md/normal", color: str2, accessibilityRole: "link", onPress: null, children: null };
      ({ onPress: obj.onPress, labelOverride } = tmp4);
      if (labelOverride == null) {
        labelOverride = label;
      }
      obj.children = labelOverride;
      tmp7Result = jsx(Text_Text.Text, {
        variant: "body-md/normal",
        color: str2,
        accessibilityRole: "link",
        onPress: null,
        children: null,
      });
    }
    tmp5 = tmp7Result;
  }
  return tmp5;
}
