// discord_app/modules/guild_onboarding_home/native/OnboardingHomeResourcesSheet.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import GuildOnboardingHomeActionCreators from "../GuildOnboardingHomeActionCreators.tsx";
import useResourceChannelsDefault from "../useResourceChannels.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
let closure_3 = fn(19040).ONBOARDING_HOME_RESOURCES_SHEET_KEY;
const jsx = fn(21).jsx;
let size = fn(2);
const result = size.fileFinishedImporting("modules/guild_onboarding_home/native/OnboardingHomeResourcesSheet.tsx");

export default function OnboardingHomeResourcesSheet(guildId) {
  guildId = guildId.guildId;
  importDefault = guildId(5753).useToken(nativeDefault.modules.mobile.TABLE_ROW_ICON_SIZE);
  let obj = guildId(5753);
  let obj2 = { children: null };
  const arr = useResourceChannelsDefault(guildId);
  obj2.children = jsx(guildId(7711).ActionSheetRow.Group, {
    hasIcons: true,
    children: useResourceChannelsDefault(guildId).map((label) => {
      const resourceChannelIconURL = height(dependencyMap[10]).getResourceChannelIconURL(label);
      const obj2 = { label: label.title, icon: null, onPress: null, arrow: true };
      let tmp4Result;
      if (null != resourceChannelIconURL) {
        const obj3 = { accessible: false, accessibilityLabel: null, style: null, source: null };
        const intl = guildId(dependencyMap[12]).intl;
        const obj4 = { name: label.title };
        obj3.accessibilityLabel = intl.formatToPlainString(guildId(dependencyMap[12]).t.j0PnmZ, obj4);
        const size = { width: height, height };
        obj3.style = size;
        const obj5 = { uri: resourceChannelIconURL };
        obj3.source = obj5;
        tmp4Result = jsx(height(dependencyMap[11]), {
          accessible: false,
          accessibilityLabel: null,
          style: null,
          source: null,
        });
        const tmpResult = height(dependencyMap[11]);
      }
      obj2.icon = tmp4Result;
      obj2.onPress = function onPress() {
        const homeResourceChannel = GuildOnboardingHomeActionCreators.selectHomeResourceChannel(
          guildId,
          label.channelId,
        );
        ActionSheetActionCreatorsDefault.hideActionSheet(closure_3);
      };
      return jsx(
        guildId(dependencyMap[9]).ActionSheetRow,
        { label: label.title, icon: null, onPress: null, arrow: true },
        label.channelId,
      );
    }),
  });
  return jsx(guildId(7709).ActionSheet, { children: null });
}
