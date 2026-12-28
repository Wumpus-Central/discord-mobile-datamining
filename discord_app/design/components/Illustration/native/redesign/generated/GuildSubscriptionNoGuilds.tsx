// discord_app/design/components/Illustration/native/redesign/generated/GuildSubscriptionNoGuilds.tsx
import shared from "../../../../../shared.tsx";
import FastImageDefault from "../../../../../../components_native/common/FastImage.tsx";
import _mod9441 from "../../index.tsx";
import noop from "../../../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting(
  "design/components/Illustration/native/redesign/generated/GuildSubscriptionNoGuilds.tsx",
);

export function getGuildSubscriptionNoGuildsSource(theme) {
  return _mod9441.getIllustrationSource(theme, {
    dark() {
      return require("../../../../../../../_runtime/metro/14610__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/14611__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/14612__.js");
    },
  });
}
export function useGuildSubscriptionNoGuildsSource() {
  const obj = shared;
  return _mod9441.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("../../../../../../../_runtime/metro/14610__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/14611__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/14612__.js");
    },
  });
}
export function GuildSubscriptionNoGuilds(arg0) {
  const obj = shared;
  const illustrationSource = _mod9441.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("../../../../../../../_runtime/metro/14610__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/14611__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/14612__.js");
    },
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("../../../../../../../_runtime/metro/14610__.js");
    },
    darker() {
      return require("../../../../../../../_runtime/metro/14611__.js");
    },
    light() {
      return require("../../../../../../../_runtime/metro/14612__.js");
    },
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}
