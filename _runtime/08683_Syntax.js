// === Module 8683: Syntax ===

// Module 8683 (Syntax)
import reviveBigInts from "reviveBigInts" /* 8684 */;
import DiscordMarkdownDefault from "DiscordMarkdown" /* 8685 */;
import _mod8686 from "module_8686" /* 8686 */;


export const Syntax = _mod8686.Syntax;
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