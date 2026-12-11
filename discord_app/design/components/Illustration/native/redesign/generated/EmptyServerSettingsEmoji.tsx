// === Module 20590: EmptyServerSettingsEmoji ===

// Module 20590 (EmptyServerSettingsEmoji)
import shared from "shared" /* 5245 */;
import FastImageDefault from "FastImage" /* 5955 */;
import _mod9228 from "module_9228" /* 9228 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/EmptyServerSettingsEmoji.tsx");

export function getEmptyServerSettingsEmojiSource(theme) {
  return _mod9228.getIllustrationSource(theme, {
    dark() {
      return require("module_20591");
    },
    darker() {
      return require("module_20592");
    },
    light() {
      return require("module_20593");
    }
  });
}
export function useEmptyServerSettingsEmojiSource() {
  const obj = shared;
  return _mod9228.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20591");
    },
    darker() {
      return require("module_20592");
    },
    light() {
      return require("module_20593");
    }
  });
}
export function EmptyServerSettingsEmoji(arg0) {
  const obj = shared;
  const illustrationSource = _mod9228.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20591");
    },
    darker() {
      return require("module_20592");
    },
    light() {
      return require("module_20593");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_20591");
    },
    darker() {
      return require("module_20592");
    },
    light() {
      return require("module_20593");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}