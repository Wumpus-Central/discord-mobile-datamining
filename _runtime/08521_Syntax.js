// === Module 8521: Syntax ===

// Module 8521 (Syntax)
import reviveBigInts from "reviveBigInts" /* 8522 */;
import DiscordMarkdownDefault from "DiscordMarkdown" /* 8523 */;
import _mod8524 from "module_8524" /* 8524 */;


export const Syntax = _mod8524.Syntax;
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