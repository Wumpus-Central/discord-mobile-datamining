// === Module 8670: Syntax ===

// Module 8670 (Syntax)
import reviveBigInts from "reviveBigInts" /* 8671 */;
import DiscordMarkdownDefault from "DiscordMarkdown" /* 8672 */;
import _mod8673 from "module_8673" /* 8673 */;


export const Syntax = _mod8673.Syntax;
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