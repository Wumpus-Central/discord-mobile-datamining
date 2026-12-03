// === Module 19384: WebhookEmpty ===

// Module 19384 (WebhookEmpty)
import shared from "shared" /* 5158 */;
import FastImageDefault from "FastImage" /* 5864 */;
import _mod9128 from "module_9128" /* 9128 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/WebhookEmpty.tsx");

export function getWebhookEmptySource(theme) {
  return _mod9128.getIllustrationSource(theme, {
    dark() {
      return require("module_19385");
    },
    darker() {
      return require("module_19386");
    },
    light() {
      return require("module_19387");
    }
  });
}
export function useWebhookEmptySource() {
  const obj = shared;
  return _mod9128.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_19385");
    },
    darker() {
      return require("module_19386");
    },
    light() {
      return require("module_19387");
    }
  });
}
export function WebhookEmpty(arg0) {
  const obj = shared;
  const illustrationSource = _mod9128.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_19385");
    },
    darker() {
      return require("module_19386");
    },
    light() {
      return require("module_19387");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_19385");
    },
    darker() {
      return require("module_19386");
    },
    light() {
      return require("module_19387");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}