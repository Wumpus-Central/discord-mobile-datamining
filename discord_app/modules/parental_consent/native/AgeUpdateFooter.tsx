// === Module 21435: AgeUpdateFooter ===

// Module 21435 (AgeUpdateFooter)
import util from "util" /* 1114 */;
import _modDef3361 from "module_3361" /* 3361 */;
import Text_Text from "Text/Text" /* 5923 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 6060 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8205 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const createStyles = fn(5396);
let closure_4 = createStyles.createStyles({ text: { textAlign: "center" } });
const size = fn(2);
const result = size.fileFinishedImporting("modules/parental_consent/native/AgeUpdateFooter.tsx");

export default function AgeUpdateFooter() {
  let obj = { variant: "body-md/medium", color: "text-muted", style: closure_4().text, children: null };
  const intl = util.intl;
  obj.children = intl.format(_modDef3361.ifObbX, {
    handleAgeVerifyHook() {
      const obj = AgeVerificationActionCreatorsDefault;
      return obj.showAgeVerificationGetStartedModal({ entryPoint: AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.PARENTAL_CONSENT_LOCKOUT });
    }
  });
  return jsx(Text_Text.Text, { variant: "body-md/medium", color: "text-muted", style: closure_4().text, children: null });
};