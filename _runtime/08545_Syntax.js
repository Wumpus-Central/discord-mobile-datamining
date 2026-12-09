// === Module 8545: Syntax ===

// Module 8545 (Syntax)
import reviveBigInts from "reviveBigInts" /* 8546 */;
import DiscordMarkdownDefault from "DiscordMarkdown" /* 8547 */;
import _mod8548 from "module_8548" /* 8548 */;


export const Syntax = _mod8548.Syntax;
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