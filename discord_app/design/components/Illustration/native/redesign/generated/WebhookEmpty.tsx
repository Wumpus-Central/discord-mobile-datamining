// === Module 19952: WebhookEmpty ===

// Module 19952 (WebhookEmpty)
import shared from "shared" /* 5314 */;
import FastImageDefault from "FastImage" /* 6022 */;
import _mod9315 from "module_9315" /* 9315 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/WebhookEmpty.tsx");

export function getWebhookEmptySource(theme) {
  return _mod9315.getIllustrationSource(theme, {
    dark() {
      return require("module_19953");
    },
    darker() {
      return require("module_19954");
    },
    light() {
      return require("module_19955");
    }
  });
}
export function useWebhookEmptySource() {
  const obj = shared;
  return _mod9315.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_19953");
    },
    darker() {
      return require("module_19954");
    },
    light() {
      return require("module_19955");
    }
  });
}
export function WebhookEmpty(arg0) {
  const obj = shared;
  const illustrationSource = _mod9315.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_19953");
    },
    darker() {
      return require("module_19954");
    },
    light() {
      return require("module_19955");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_19953");
    },
    darker() {
      return require("module_19954");
    },
    light() {
      return require("module_19955");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}