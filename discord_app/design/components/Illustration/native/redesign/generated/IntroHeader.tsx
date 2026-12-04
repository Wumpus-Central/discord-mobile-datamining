// discord_app/design/components/Illustration/native/redesign/generated/IntroHeader.tsx
import shared from "../../../../../shared.tsx";
import FastImageDefault from "../../../../../../components_native/common/FastImage.tsx";
import _mod9194 from "../../index.tsx";
import noop from "../../../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/IntroHeader.tsx");

export function getIntroHeaderSource(theme) {
  return _mod9194.getIllustrationSource(theme, {
    dark() {
      return require("../../../../../../../_runtime/metro/20791__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/20792__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/20793__.js");
    },
  });
}
export function useIntroHeaderSource() {
  const obj = shared;
  return _mod9194.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("../../../../../../../_runtime/metro/20791__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/20792__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/20793__.js");
    },
  });
}
export function IntroHeader(arg0) {
  const obj = shared;
  const illustrationSource = _mod9194.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("../../../../../../../_runtime/metro/20791__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/20792__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/20793__.js");
    },
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("../../../../../../../_runtime/metro/20791__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/20792__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/20793__.js");
    },
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}
