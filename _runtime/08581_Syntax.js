// === Module 8581: Syntax ===

// Module 8581 (Syntax)
import reviveBigInts from "reviveBigInts" /* 8582 */;
import DiscordMarkdownDefault from "DiscordMarkdown" /* 8583 */;
import _mod8584 from "module_8584" /* 8584 */;


export const Syntax = _mod8584.Syntax;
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