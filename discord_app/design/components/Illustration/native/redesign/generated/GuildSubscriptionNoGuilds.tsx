// === Module 13922: GuildSubscriptionNoGuilds ===

// Module 13922 (GuildSubscriptionNoGuilds)
import shared from "shared" /* 5161 */;
import FastImageDefault from "FastImage" /* 5866 */;
import _mod9131 from "module_9131" /* 9131 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/GuildSubscriptionNoGuilds.tsx");

export function getGuildSubscriptionNoGuildsSource(theme) {
  return _mod9131.getIllustrationSource(theme, {
    dark() {
      return require("module_13923");
    },
    darker() {
      return require("module_13924");
    },
    light() {
      return require("module_13925");
    }
  });
}
export function useGuildSubscriptionNoGuildsSource() {
  const obj = shared;
  return _mod9131.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_13923");
    },
    darker() {
      return require("module_13924");
    },
    light() {
      return require("module_13925");
    }
  });
}
export function GuildSubscriptionNoGuilds(arg0) {
  const obj = shared;
  const illustrationSource = _mod9131.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_13923");
    },
    darker() {
      return require("module_13924");
    },
    light() {
      return require("module_13925");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_13923");
    },
    darker() {
      return require("module_13924");
    },
    light() {
      return require("module_13925");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}