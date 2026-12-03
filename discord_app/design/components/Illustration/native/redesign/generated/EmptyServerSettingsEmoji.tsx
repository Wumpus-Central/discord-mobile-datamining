// === Module 20207: EmptyServerSettingsEmoji ===

// Module 20207 (EmptyServerSettingsEmoji)
import shared from "shared" /* 5158 */;
import FastImageDefault from "FastImage" /* 5864 */;
import _mod9128 from "module_9128" /* 9128 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/EmptyServerSettingsEmoji.tsx");

export function getEmptyServerSettingsEmojiSource(theme) {
  return _mod9128.getIllustrationSource(theme, {
    dark() {
      return require("module_20208");
    },
    darker() {
      return require("module_20209");
    },
    light() {
      return require("module_20210");
    }
  });
}
export function useEmptyServerSettingsEmojiSource() {
  const obj = shared;
  return _mod9128.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20208");
    },
    darker() {
      return require("module_20209");
    },
    light() {
      return require("module_20210");
    }
  });
}
export function EmptyServerSettingsEmoji(arg0) {
  const obj = shared;
  const illustrationSource = _mod9128.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20208");
    },
    darker() {
      return require("module_20209");
    },
    light() {
      return require("module_20210");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_20208");
    },
    darker() {
      return require("module_20209");
    },
    light() {
      return require("module_20210");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}