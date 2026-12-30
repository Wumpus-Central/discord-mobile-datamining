// _runtime/08770_Syntax.js
import reviveBigInts from "08771_reviveBigInts.js";
import DiscordMarkdownDefault from "08772_DiscordMarkdown.js";
import _mod8773 from "metro/08773__.js";

export const Syntax = _mod8773.Syntax;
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
