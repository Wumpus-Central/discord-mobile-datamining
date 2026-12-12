// === Module 9263: guildEventDetailsParser ===

// Module 9263 (guildEventDetailsParser)
import MarkupUtils from "MarkupUtils" /* 6724 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/guildEventDetailsParser.native.tsx");

export const guildEventDetailsParser = MarkupUtils.parseGuildEventDescription;
export const guildEventLocationParser = MarkupUtils.reactParserFor(MarkupUtils.guildEventLocationRules);