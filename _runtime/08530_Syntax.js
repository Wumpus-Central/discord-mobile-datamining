// === Module 8530: Syntax ===

// Module 8530 (Syntax)
import reviveBigInts from "reviveBigInts" /* 8531 */;
import DiscordMarkdownDefault from "DiscordMarkdown" /* 8532 */;
import _mod8533 from "module_8533" /* 8533 */;


export const Syntax = _mod8533.Syntax;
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