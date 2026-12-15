// discord_app/modules/conjure/builder/native/ConjurePublishHeaderButton.tsx
import ArrowLargeRightIcon from "../../../../design/components/Icon/native/redesign/generated/ArrowLargeRightIcon.tsx";
import ConjureEditorIconButtonDefault from "ConjureEditorIconButton.tsx";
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
  let tmp4Result = null;
  if (null != publish) {
    const obj = {
      IconComponent: ArrowLargeRightIcon.ArrowLargeRightIcon,
      primary: "primary" === variant,
      onPress() {
        return closure_0("header");
      },
      loading: "publishing" === state,
      disabled: publish.disabled,
      accessibilityLabel: text,
      accessibilityHint: hint,
    };
    tmp4Result = jsx(ConjureEditorIconButtonDefault, {
      IconComponent: ArrowLargeRightIcon.ArrowLargeRightIcon,
      primary: "primary" === variant,
      onPress() {
        return closure_0("header");
      },
      loading: "publishing" === state,
      disabled: publish.disabled,
      accessibilityLabel: text,
      accessibilityHint: hint,
    });
    const tmpResult = ConjureEditorIconButtonDefault;
  }
  return tmp4Result;
}
