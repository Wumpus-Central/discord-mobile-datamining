// === Module 19317: ConjurePublishHeaderButton ===

// Module 19317 (ConjurePublishHeaderButton)
import ArrowLargeRightIcon from "ArrowLargeRightIcon" /* 18936 */;
import ConjureEditorIconButtonDefault from "ConjureEditorIconButton" /* 19182 */;
import useConjureStartPublishDefault from "useConjureStartPublish" /* 19318 */;
import noop from "module_19" /* 19 */;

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
      accessibilityHint: hint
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
      accessibilityHint: hint
    });
    const tmpResult = ConjureEditorIconButtonDefault;
  }
  return tmp4Result;
};