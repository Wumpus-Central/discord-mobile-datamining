// === Module 21030: AgeUpdateFooter ===

// Module 21030 (AgeUpdateFooter)
import util from "util" /* 1113 */;
import _modDef3247 from "module_3247" /* 3247 */;
import Text_Text from "Text/Text" /* 5762 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5898 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8034 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const createStyles = fn(5242);
let closure_4 = createStyles.createStyles({ text: { textAlign: "center" } });
const size = fn(2);
const result = size.fileFinishedImporting("modules/parental_consent/native/AgeUpdateFooter.tsx");

export default function AgeUpdateFooter() {
  let obj = { variant: "body-md/medium", color: "text-muted", style: closure_4().text, children: null };
  const intl = util.intl;
  obj.children = intl.format(_modDef3247.ifObbX, {
    handleAgeVerifyHook() {
      const obj = AgeVerificationActionCreatorsDefault;
      return obj.showAgeVerificationGetStartedModal({ entryPoint: AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.PARENTAL_CONSENT_LOCKOUT });
    }
  });
  return jsx(Text_Text.Text, { variant: "body-md/medium", color: "text-muted", style: closure_4().text, children: null });
};