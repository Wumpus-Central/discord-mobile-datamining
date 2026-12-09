// === Module 15816: conjureCreatorByline ===

// Module 15816 (conjureCreatorByline)
import util from "util" /* 1113 */;
import _modDef4345 from "module_4345" /* 4345 */;
import UserUtils from "UserUtils" /* 5259 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/app_hover_card/conjureCreatorByline.tsx");

export const CONJURE_CREATOR_BYLINE_AVATAR_SIZE = 20;
export function formatConjureCreatorByline(creator) {
  const intl = util.intl;
  const obj = { name: UserUtils.getName(creator) };
  return intl.format(_modDef4345["6/x9LD"], obj);
}