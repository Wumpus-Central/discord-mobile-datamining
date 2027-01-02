// === Module 14789: GuildSubscriptionNoGuilds ===

// Module 14789 (GuildSubscriptionNoGuilds)
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6122 */;
import _mod9442 from "module_9442" /* 9442 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/GuildSubscriptionNoGuilds.tsx");

export function getGuildSubscriptionNoGuildsSource(theme) {
  return _mod9442.getIllustrationSource(theme, {
    dark() {
      return require("module_14790");
    },
    darker() {
      return require("module_14791");
    },
    light() {
      return require("module_14792");
    }
  });
}
export function useGuildSubscriptionNoGuildsSource() {
  const obj = shared;
  return _mod9442.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14790");
    },
    darker() {
      return require("module_14791");
    },
    light() {
      return require("module_14792");
    }
  });
}
export function GuildSubscriptionNoGuilds(arg0) {
  const obj = shared;
  const illustrationSource = _mod9442.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14790");
    },
    darker() {
      return require("module_14791");
    },
    light() {
      return require("module_14792");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_14790");
    },
    darker() {
      return require("module_14791");
    },
    light() {
      return require("module_14792");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}