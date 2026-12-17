// === Module 16040: conjureCreatorByline ===

// Module 16040 (conjureCreatorByline)
import util from "util" /* 1114 */;
import _modDef4454 from "module_4454" /* 4454 */;
import UserUtils from "UserUtils" /* 5370 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/app_hover_card/conjureCreatorByline.tsx");

export const CONJURE_CREATOR_BYLINE_AVATAR_SIZE = 20;
export function formatConjureCreatorByline(creator) {
  const intl = util.intl;
  const obj = { name: UserUtils.getName(creator) };
  return intl.format(_modDef4454["6/x9LD"], obj);
}