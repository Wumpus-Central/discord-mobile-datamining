// === Module 15580: conjureCreatorByline ===

// Module 15580 (conjureCreatorByline)
import util from "util" /* 1112 */;
import _modDef4356 from "module_4356" /* 4356 */;
import UserUtils from "UserUtils" /* 5210 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/app_hover_card/conjureCreatorByline.tsx");

export const CONJURE_CREATOR_BYLINE_AVATAR_SIZE = 20;
export function formatConjureCreatorByline(creator) {
  const intl = util.intl;
  const obj = { name: UserUtils.getName(creator) };
  return intl.format(_modDef4356["6/x9LD"], obj);
}