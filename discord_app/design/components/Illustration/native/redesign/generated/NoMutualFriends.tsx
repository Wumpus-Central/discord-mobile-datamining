// discord_app/design/components/Illustration/native/redesign/generated/NoMutualFriends.tsx
import shared from "../../../../../shared.tsx";
import FastImageDefault from "../../../../../../components_native/common/FastImage.tsx";
import _mod9176 from "../../index.tsx";
import noop from "../../../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting(
  "design/components/Illustration/native/redesign/generated/NoMutualFriends.tsx",
);

export function getNoMutualFriendsSource(theme) {
  return _mod9176.getIllustrationSource(theme, {
    dark() {
      return require("../../../../../../../_runtime/metro/13546__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/13547__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/13548__.js");
    },
  });
}
export function useNoMutualFriendsSource() {
  const obj = shared;
  return _mod9176.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("../../../../../../../_runtime/metro/13546__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/13547__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/13548__.js");
    },
  });
}
export function NoMutualFriends(arg0) {
  const obj = shared;
  const illustrationSource = _mod9176.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("../../../../../../../_runtime/metro/13546__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/13547__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/13548__.js");
    },
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("../../../../../../../_runtime/metro/13546__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/13547__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/13548__.js");
    },
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}
