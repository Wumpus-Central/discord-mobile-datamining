// discord_app/modules/guild_profile/native/components/GuildProfileCreateTagUpsell.tsx
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import AnalyticsLocationDefault from "../../../app_analytics/AnalyticsLocation.tsx";
import GuildTagAnalytics from "../../../guild_tag/GuildTagAnalytics.tsx";
import openGuildTagCreateFlowDefault from "../../../guild_tag/native/openGuildTagCreateFlow.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const Pressable = fn(17).Pressable;
const jsx = fn(21).jsx;
const createStyles = fn(5186);
let closure_5 = createStyles.createStyles({
  upsell: { minHeight: 44, alignItems: "center", justifyContent: "center" },
});
const GuildProfileCreateTagUpsell = "GuildProfileCreateTagUpsell";
const size = fn(2);
let result = size.fileFinishedImporting("modules/guild_profile/native/components/GuildProfileCreateTagUpsell.tsx");

export default function GuildProfileCreateTagUpsell(guildId) {
  guildId = guildId.guildId;
  let creatableGuilds;
  const tmp = closure_5();
  const guildTagCreationUpsell = guildId(14509).useGuildTagCreationUpsell(
    GuildProfileCreateTagUpsell,
    creatableGuilds(14511),
  );
  creatableGuilds = guildTagCreationUpsell.creatableGuilds;
  let tmp5 = null;
  if (guildTagCreationUpsell.isUpsellVisible) {
    let obj2 = {
      style: tmp.upsell,
      role: "button",
      onPress: function handlePress() {
        const result = GuildTagAnalytics.trackServerTagCreateClicked(GuildProfileCreateTagUpsell, false);
        ActionSheetActionCreatorsDefault.hideActionSheet("GuildProfileActionSheet:" + guildId);
        openGuildTagCreateFlowDefault(creatableGuilds, AnalyticsLocationDefault.GUILD_PROFILE_GUILD_TAG_CREATE_UPSELL);
      },
      children: null,
    };
    const obj3 = { variant: "body-md/medium", color: "text-muted", children: null };
    const intl = tmp2(1113).intl;
    obj3.children = intl.string(tmp2(1113).t.J0YWRq);
    obj2.children = jsx(tmp2(5707).Text, { variant: "body-md/medium", color: "text-muted", children: null });
    tmp5 = (
      <Pressable
        style={tmp.upsell}
        role="button"
        onPress={function handlePress() {
          const result = GuildTagAnalytics.trackServerTagCreateClicked(GuildProfileCreateTagUpsell, false);
          ActionSheetActionCreatorsDefault.hideActionSheet("GuildProfileActionSheet:" + guildId);
          openGuildTagCreateFlowDefault(
            creatableGuilds,
            AnalyticsLocationDefault.GUILD_PROFILE_GUILD_TAG_CREATE_UPSELL,
          );
        }}
      >
        {null}
      </Pressable>
    );
  }
  return tmp5;
}
