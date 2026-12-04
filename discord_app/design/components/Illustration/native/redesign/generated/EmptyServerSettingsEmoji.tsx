// === Module 20649: EmptyServerSettingsEmoji ===

// Module 20649 (EmptyServerSettingsEmoji)
import shared from "shared" /* 5225 */;
import FastImageDefault from "FastImage" /* 5930 */;
import _mod9194 from "module_9194" /* 9194 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/EmptyServerSettingsEmoji.tsx");

export function getEmptyServerSettingsEmojiSource(theme) {
  return _mod9194.getIllustrationSource(theme, {
    dark() {
      return require("module_20650");
    },
    darker() {
      return require("module_20651");
    },
    light() {
      return require("module_20652");
    }
  });
}
export function useEmptyServerSettingsEmojiSource() {
  const obj = shared;
  return _mod9194.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20650");
    },
    darker() {
      return require("module_20651");
    },
    light() {
      return require("module_20652");
    }
  });
}
export function EmptyServerSettingsEmoji(arg0) {
  const obj = shared;
  const illustrationSource = _mod9194.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_20650");
    },
    darker() {
      return require("module_20651");
    },
    light() {
      return require("module_20652");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_20650");
    },
    darker() {
      return require("module_20651");
    },
    light() {
      return require("module_20652");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}