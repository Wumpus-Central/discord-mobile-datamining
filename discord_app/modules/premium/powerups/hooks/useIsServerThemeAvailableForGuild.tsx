// discord_app/modules/premium/powerups/hooks/useIsServerThemeAvailableForGuild.tsx
import GuildThemeResolver from "../../../guild_themes/GuildThemeResolver.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/premium/powerups/hooks/useIsServerThemeAvailableForGuild.tsx");

export default function useIsServerThemeAvailableForGuild(arg0, GuildThemeNuxTrigger) {
  return null != GuildThemeResolver.useEnabledGuildThemeForGuildId(arg0, GuildThemeNuxTrigger);
}
