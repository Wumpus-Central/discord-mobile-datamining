// === Module 8484: Syntax ===

// Module 8484 (Syntax)
import reviveBigInts from "reviveBigInts" /* 8485 */;
import DiscordMarkdownDefault from "DiscordMarkdown" /* 8486 */;
import _mod8487 from "module_8487" /* 8487 */;


export const Syntax = _mod8487.Syntax;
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