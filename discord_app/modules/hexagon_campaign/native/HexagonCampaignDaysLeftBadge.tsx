// === Module 16968: HexagonCampaignDaysLeftBadge ===

// Module 16968 (HexagonCampaignDaysLeftBadge)
import util from "util" /* 1114 */;
import _modDef4846 from "module_4846" /* 4846 */;
import ClockIcon from "ClockIcon" /* 6073 */;
import Badge from "Badge" /* 6968 */;
import useHexagonCampaignDaysLeft from "useHexagonCampaignDaysLeft" /* 16969 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/HexagonCampaignDaysLeftBadge.tsx");

export default function HexagonCampaignDaysLeftBadge(variant) {
  let str = variant.variant;
  if (str === undefined) {
    str = "secondary";
  }
  const hexagonCampaignDaysLeft = useHexagonCampaignDaysLeft.useHexagonCampaignDaysLeft(variant.perk);
  const obj2 = { type: null, variant: null, icon: null };
  const obj3 = { text: null };
  const intl = util.intl;
  obj3.text = intl.formatToPlainString(_modDef4846["noGK/D"], { days: hexagonCampaignDaysLeft });
  obj2.type = obj3;
  obj2.variant = str;
  obj2.icon = ClockIcon.ClockIcon;
  return jsx(Badge.Badge, { type: null, variant: null, icon: null });
};