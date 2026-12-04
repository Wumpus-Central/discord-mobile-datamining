// === Module 19822: WebhookEmpty ===

// Module 19822 (WebhookEmpty)
import shared from "shared" /* 5225 */;
import FastImageDefault from "FastImage" /* 5930 */;
import _mod9195 from "module_9195" /* 9195 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/WebhookEmpty.tsx");

export function getWebhookEmptySource(theme) {
  return _mod9195.getIllustrationSource(theme, {
    dark() {
      return require("module_19823");
    },
    darker() {
      return require("module_19824");
    },
    light() {
      return require("module_19825");
    }
  });
}
export function useWebhookEmptySource() {
  const obj = shared;
  return _mod9195.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_19823");
    },
    darker() {
      return require("module_19824");
    },
    light() {
      return require("module_19825");
    }
  });
}
export function WebhookEmpty(arg0) {
  const obj = shared;
  const illustrationSource = _mod9195.getIllustrationSource(obj.useThemeContext().theme, {
    dark() {
      return require("module_19823");
    },
    darker() {
      return require("module_19824");
    },
    light() {
      return require("module_19825");
    }
  });
  const obj4 = {};
  const obj3 = {
    dark() {
      return require("module_19823");
    },
    darker() {
      return require("module_19824");
    },
    light() {
      return require("module_19825");
    }
  };
  const merged = Object.assign(arg0);
  obj4.source = illustrationSource;
  return jsx(FastImageDefault, {});
}