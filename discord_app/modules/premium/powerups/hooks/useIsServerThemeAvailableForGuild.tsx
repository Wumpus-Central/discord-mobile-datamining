// === Module 15224: useIsServerThemeAvailableForGuild ===

// Module 15224 (useIsServerThemeAvailableForGuild)
import GuildThemeResolver from "GuildThemeResolver" /* 15225 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/powerups/hooks/useIsServerThemeAvailableForGuild.tsx");

export default function useIsServerThemeAvailableForGuild(arg0, GuildThemeNuxTrigger) {
  return null != GuildThemeResolver.useEnabledGuildThemeForGuildId(arg0, GuildThemeNuxTrigger);
};