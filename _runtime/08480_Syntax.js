// === Module 8480: Syntax ===

// Module 8480 (Syntax)
import reviveBigInts from "reviveBigInts" /* 8481 */;
import DiscordMarkdownDefault from "DiscordMarkdown" /* 8482 */;
import _mod8483 from "module_8483" /* 8483 */;


export const Syntax = _mod8483.Syntax;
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