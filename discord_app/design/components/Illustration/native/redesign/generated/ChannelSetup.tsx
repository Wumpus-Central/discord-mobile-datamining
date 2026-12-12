// discord_app/design/components/Illustration/native/redesign/generated/ChannelSetup.tsx
import shared from "../../../../../shared.tsx";
import FastImageDefault from "../../../../../../components_native/common/FastImage.tsx";
import _mod9244 from "../../index.tsx";
import noop from "../../../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/ChannelSetup.tsx");

export function getChannelSetupSource(theme) {
  return _mod9244.getIllustrationSource(theme, {
    dark() {
      return require("../../../../../../../_runtime/metro/20823__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/20824__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/20825__.js");
    },
  });
}
export function useChannelSetupSource() {
  const obj = shared;
  return _mod9244.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("../../../../../../../_runtime/metro/20823__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/20824__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/20825__.js");
    },
  });
}
export function ChannelSetup(arg0) {
  const obj = shared;
  const illustrationSource = _mod9244.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("../../../../../../../_runtime/metro/20823__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/20824__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/20825__.js");
    },
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("../../../../../../../_runtime/metro/20823__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/20824__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/20825__.js");
    },
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}
