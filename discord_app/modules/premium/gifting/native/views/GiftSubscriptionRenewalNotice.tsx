// === Module 11863: GiftSubscriptionRenewalNotice ===

// Module 11863 (GiftSubscriptionRenewalNotice)
import util from "util" /* 1113 */;
import _modDef2945 from "module_2945" /* 2945 */;
import Text_Text from "Text/Text" /* 5762 */;
import noop from "module_19" /* 19 */;

require = fn;
const SubscriptionIntervalTypes = fn(1391).SubscriptionIntervalTypes;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/gifting/native/views/GiftSubscriptionRenewalNotice.tsx");

export function GiftSubscriptionRenewalNotice(renews) {
  if (false === renews.renews) {
    return null;
  } else {
    const intl = util.intl;
    if (tmp === SubscriptionIntervalTypes.MONTH) {
      let RdrnRc = _modDef2945.p3wUY4;
    } else {
      RdrnRc = _modDef2945.RdrnRc;
    }
    const obj = { variant: "body-md/medium", style: tmp2, children: intl.string(RdrnRc) };
    return jsx(Text_Text.Text, { variant: "body-md/medium", style: tmp2, children: intl.string(RdrnRc) });
  }
}