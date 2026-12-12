// === Module 14205: GuildSubscriptionNoGuilds ===

// Module 14205 (GuildSubscriptionNoGuilds)
import shared from "shared" /* 5251 */;
import FastImageDefault from "FastImage" /* 5958 */;
import _mod9244 from "module_9244" /* 9244 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/GuildSubscriptionNoGuilds.tsx");

export function getGuildSubscriptionNoGuildsSource(theme) {
  return _mod9244.getIllustrationSource(theme, {
    dark() {
      return require("module_14206");
    },
    darker() {
      return require("module_14207");
    },
    light() {
      return require("module_14208");
    }
  });
}
export function useGuildSubscriptionNoGuildsSource() {
  const obj = shared;
  return _mod9244.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14206");
    },
    darker() {
      return require("module_14207");
    },
    light() {
      return require("module_14208");
    }
  });
}
export function GuildSubscriptionNoGuilds(arg0) {
  const obj = shared;
  const illustrationSource = _mod9244.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_14206");
    },
    darker() {
      return require("module_14207");
    },
    light() {
      return require("module_14208");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_14206");
    },
    darker() {
      return require("module_14207");
    },
    light() {
      return require("module_14208");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}