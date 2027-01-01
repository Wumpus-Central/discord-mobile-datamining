// _runtime/08771_Syntax.js
import reviveBigInts from "08772_reviveBigInts.js";
import DiscordMarkdownDefault from "08773_DiscordMarkdown.js";
import _mod8774 from "metro/08774__.js";

export const Syntax = _mod8774.Syntax;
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
