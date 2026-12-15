// _runtime/08667_Syntax.js
import reviveBigInts from "08668_reviveBigInts.js";
import DiscordMarkdownDefault from "08669_DiscordMarkdown.js";
import _mod8670 from "metro/08670__.js";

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
