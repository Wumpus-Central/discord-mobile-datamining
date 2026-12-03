// === Module 9150: guildEventDetailsParser ===

// Module 9150 (guildEventDetailsParser)
import MarkupUtils from "MarkupUtils" /* 6627 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/guildEventDetailsParser.native.tsx");

export const guildEventDetailsParser = MarkupUtils.parseGuildEventDescription;
export const guildEventLocationParser = MarkupUtils.reactParserFor(MarkupUtils.guildEventLocationRules);