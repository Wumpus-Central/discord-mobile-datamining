// === Module 8522: Syntax ===

// Module 8522 (Syntax)
import reviveBigInts from "reviveBigInts" /* 8523 */;
import DiscordMarkdownDefault from "DiscordMarkdown" /* 8524 */;
import _mod8525 from "module_8525" /* 8525 */;


export const Syntax = _mod8525.Syntax;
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