// discord_app/design/components/Illustration/native/redesign/generated/SubscriptionPlaceholderPattern.tsx
import shared from "../../../../../shared.tsx";
import FastImageDefault from "../../../../../../components_native/common/FastImage.tsx";
import _mod9168 from "../../index.tsx";
import noop from "../../../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting(
  "design/components/Illustration/native/redesign/generated/SubscriptionPlaceholderPattern.tsx",
);

export function getSubscriptionPlaceholderPatternSource(theme) {
  return _mod9168.getIllustrationSource(theme, {
    dark() {
      return require("../../../../../../../_runtime/metro/14066__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/14067__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/14068__.js");
    },
  });
}
export function useSubscriptionPlaceholderPatternSource() {
  const obj = shared;
  return _mod9168.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("../../../../../../../_runtime/metro/14066__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/14067__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/14068__.js");
    },
  });
}
export function SubscriptionPlaceholderPattern(arg0) {
  const obj = shared;
  const illustrationSource = _mod9168.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("../../../../../../../_runtime/metro/14066__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/14067__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/14068__.js");
    },
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("../../../../../../../_runtime/metro/14066__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/14067__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/14068__.js");
    },
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}
