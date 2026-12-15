// === Module 8667: Syntax ===

// Module 8667 (Syntax)
import reviveBigInts from "reviveBigInts" /* 8668 */;
import DiscordMarkdownDefault from "DiscordMarkdown" /* 8669 */;
import _mod8670 from "module_8670" /* 8670 */;


export const Syntax = _mod8670.Syntax;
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