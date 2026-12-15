// === Module 14284: GuildSubscriptionNoGuilds ===

// Module 14284 (GuildSubscriptionNoGuilds)
import shared from "shared" /* 5314 */;
import FastImageDefault from "FastImage" /* 6022 */;
import _mod9315 from "module_9315" /* 9315 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/GuildSubscriptionNoGuilds.tsx");

export function getGuildSubscriptionNoGuildsSource(theme) {
  return _mod9315.getIllustrationSource(theme, {
    dark() {
      return require("module_14285");
    },
    darker() {
      return require("module_14286");
    },
    light() {
      return require("module_14287");
    }
  });
}
export function useGuildSubscriptionNoGuildsSource() {
  const obj = shared;
  return _mod9315.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14285");
    },
    darker() {
      return require("module_14286");
    },
    light() {
      return require("module_14287");
    }
  });
}
export function GuildSubscriptionNoGuilds(arg0) {
  const obj = shared;
  const illustrationSource = _mod9315.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14285");
    },
    darker() {
      return require("module_14286");
    },
    light() {
      return require("module_14287");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_14285");
    },
    darker() {
      return require("module_14286");
    },
    light() {
      return require("module_14287");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}