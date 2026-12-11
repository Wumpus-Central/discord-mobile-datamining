// discord_app/design/components/Illustration/native/redesign/generated/Tier048Px.tsx
import shared from "../../../../../shared.tsx";
import FastImageDefault from "../../../../../../components_native/common/FastImage.tsx";
import _mod9239 from "../../index.tsx";
import noop from "../../../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/Tier048Px.tsx");

export function getTier048PxSource(theme) {
  return _mod9239.getIllustrationSource(theme, {
    dark() {
      return require("../../../../../../../_runtime/metro/14164__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/14165__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/14166__.js");
    },
  });
}
export function useTier048PxSource() {
  const obj = shared;
  return _mod9239.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("../../../../../../../_runtime/metro/14164__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/14165__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/14166__.js");
    },
  });
}
export function Tier048Px(arg0) {
  const obj = shared;
  const illustrationSource = _mod9239.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("../../../../../../../_runtime/metro/14164__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/14165__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/14166__.js");
    },
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("../../../../../../../_runtime/metro/14164__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/14165__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/14166__.js");
    },
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}
