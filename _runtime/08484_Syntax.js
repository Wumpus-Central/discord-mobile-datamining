// _runtime/08484_Syntax.js
import reviveBigInts from "08485_reviveBigInts.js";
import DiscordMarkdownDefault from "08486_DiscordMarkdown.js";
import _mod8487 from "metro/08487__.js";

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
