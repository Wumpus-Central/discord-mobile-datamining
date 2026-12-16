// discord_app/modules/conjure/builder/native/ConjurePublishHeaderButton.tsx
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import useConjureStartPublishDefault from "../../publish/useConjureStartPublish.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjurePublishHeaderButton.tsx");

export default function ConjurePublishHeaderButton(button) {
  button = button.button;
  ({ publish, hint } = button);
  ({ publishOptions, state, variant, text } = button);
  closure_0 = useConjureStartPublishDefault(button.projectId, publish, publishOptions);
  let tmp3Result = null;
  if (null != publish) {
    const obj = {
      size: "sm",
      variant,
      text,
      shrink: true,
      onPress() {
        return closure_0("header");
      },
      loading: null,
      disabled: null,
      accessibilityHint: null,
    };
    let tmp5 = "publishing" === state;
    if (tmp5) {
      tmp5 = !publish.showsProgress;
    }
    obj.loading = tmp5;
    obj.disabled = publish.disabled;
    obj.accessibilityHint = hint;
    tmp3Result = jsx(components_Button_Button.Button, {
      size: "sm",
      variant,
      text,
      shrink: true,
      onPress() {
        return closure_0("header");
      },
      loading: null,
      disabled: null,
      accessibilityHint: null,
    });
  }
  return tmp3Result;
}
