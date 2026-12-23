// === Module 12286: GiftSubscriptionRenewalNotice ===

// Module 12286 (GiftSubscriptionRenewalNotice)
import util from "util" /* 1114 */;
import _modDef2997 from "module_2997" /* 2997 */;
import Text_Text from "Text/Text" /* 5923 */;
import noop from "module_19" /* 19 */;

require = fn;
const SubscriptionIntervalTypes = fn(1394).SubscriptionIntervalTypes;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/gifting/native/views/GiftSubscriptionRenewalNotice.tsx");

export function GiftSubscriptionRenewalNotice(renews) {
  if (false === renews.renews) {
    return null;
  } else {
    const intl = util.intl;
    if (tmp === SubscriptionIntervalTypes.MONTH) {
      let RdrnRc = _modDef2997.p3wUY4;
    } else {
      RdrnRc = _modDef2997.RdrnRc;
    }
    const obj = { variant: "body-md/medium", style: tmp2, children: intl.string(RdrnRc) };
    return jsx(Text_Text.Text, { variant: "body-md/medium", style: tmp2, children: intl.string(RdrnRc) });
  }
}