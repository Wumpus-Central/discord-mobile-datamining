// === Module 19649: WebhookEmpty ===

// Module 19649 (WebhookEmpty)
import shared from "shared" /* 5196 */;
import FastImageDefault from "FastImage" /* 5907 */;
import _mod9176 from "module_9176" /* 9176 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/WebhookEmpty.tsx");

export function getWebhookEmptySource(theme) {
  return _mod9176.getIllustrationSource(theme, {
    dark() {
      return require("module_19650");
    },
    darker() {
      return require("module_19651");
    },
    light() {
      return require("module_19652");
    }
  });
}
export function useWebhookEmptySource() {
  const obj = shared;
  return _mod9176.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_19650");
    },
    darker() {
      return require("module_19651");
    },
    light() {
      return require("module_19652");
    }
  });
}
export function WebhookEmpty(arg0) {
  const obj = shared;
  const illustrationSource = _mod9176.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_19650");
    },
    darker() {
      return require("module_19651");
    },
    light() {
      return require("module_19652");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_19650");
    },
    darker() {
      return require("module_19651");
    },
    light() {
      return require("module_19652");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}