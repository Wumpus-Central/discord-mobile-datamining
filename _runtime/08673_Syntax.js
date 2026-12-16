// === Module 8673: Syntax ===

// Module 8673 (Syntax)
import reviveBigInts from "reviveBigInts" /* 8674 */;
import DiscordMarkdownDefault from "DiscordMarkdown" /* 8675 */;
import _mod8676 from "module_8676" /* 8676 */;


export const Syntax = _mod8676.Syntax;
export function parse(arg0, arg1, arg2) {
  const obj = reviveBigInts;
  const tmp = arg1;
  return obj.decodeAstJson(DiscordMarkdownDefault.parseToAstString(arg0, tmp, arg2));
}
export function parseLossless(arg0, arg1, arg2) {
  const obj = reviveBigInts;
  const tmp = arg1;
  return obj.decodeAstJson(DiscordMarkdownDefault.parseLosslessToAstString(arg0, tmp, arg2));
}