// discord_app/modules/conjure/publish/native/ConjurePublishCtaCard.tsx
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import useConjurePublishActionDefault from "../useConjurePublishAction.tsx";
import useConjureStartPublishDefault from "../useConjureStartPublish.tsx";
import conjurePublishCard from "../conjurePublishCard.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function PublishCta(publish) {
  publish = publish.publish;
  closure_0 = useConjureStartPublishDefault(publish.projectId, publish);
  const obj = { text: publish.label, variant: "primary", size: "sm", loading: null, onPress: null };
  let tmp2 = "publishing" === publish.state;
  if (tmp2) {
    tmp2 = !publish.showsProgress;
  }
  obj.loading = tmp2;
  obj.onPress = function onPress() {
    return closure_0("card");
  };
  return React3(Stack_Stack.Stack, { direction: "horizontal", children: React3(components_Button_Button.Button, obj) });
}
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePublishCtaCard.tsx");

export default function ConjurePublishCtaCard(projectId) {
  projectId = projectId.projectId;
  const tmp2 = useConjurePublishActionDefault(projectId);
  let tmp5Result = null;
  if (null != tmp2) {
    tmp5Result = null;
    if (obj.isConjurePublishCtaVisible(tmp2, projectId.cta)) {
      const obj2 = { projectId, publish: tmp2 };
      items = [React3(PublishCta, obj2)];
      let tmp6Result = null;
      if (null != tmp2.failure) {
        const obj3 = {
          variant: "body-sm/normal",
          color: "text-feedback-critical",
          accessibilityRole: "alert",
          children: tmp2.failure,
        };
        tmp6Result = React3(Text_Text.Text, obj3);
      }
      const obj4 = { spacing: 12, children: null };
      items[1] = tmp6Result;
      obj4.children = items;
      tmp5Result = React4(Stack_Stack.Stack, obj4);
    }
    obj = conjurePublishCard;
  }
  return tmp5Result;
}
