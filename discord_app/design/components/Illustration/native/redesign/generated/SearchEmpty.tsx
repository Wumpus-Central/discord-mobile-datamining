// discord_app/design/components/Illustration/native/redesign/generated/SearchEmpty.tsx
import shared from "../../../../../shared.tsx";
import FastImageDefault from "../../../../../../components_native/common/FastImage.tsx";
import _mod9128 from "../../index.tsx";
import noop from "../../../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/SearchEmpty.tsx");

export function getSearchEmptySource(theme) {
  return _mod9128.getIllustrationSource(theme, {
    dark() {
      return require("../../../../../../../_runtime/metro/10891__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/10892__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/10893__.js");
    },
  });
}
export function useSearchEmptySource() {
  const obj = shared;
  return _mod9128.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("../../../../../../../_runtime/metro/10891__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/10892__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/10893__.js");
    },
  });
}
export function SearchEmpty(arg0) {
  const obj = shared;
  const illustrationSource = _mod9128.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("../../../../../../../_runtime/metro/10891__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/10892__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/10893__.js");
    },
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("../../../../../../../_runtime/metro/10891__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/10892__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/10893__.js");
    },
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}
