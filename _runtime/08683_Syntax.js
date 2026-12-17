// _runtime/08683_Syntax.js
import reviveBigInts from "08684_reviveBigInts.js";
import DiscordMarkdownDefault from "08685_DiscordMarkdown.js";
import _mod8686 from "metro/08686__.js";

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
