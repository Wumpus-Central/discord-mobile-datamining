// discord_app/modules/profile_customization/openProfileSettings.tsx
import openUserSettings from "../user_settings/core/native/openUserSettings.tsx";
import GuildIdentityActionCreators from "../guild_identity/GuildIdentityActionCreators.tsx";
import UserStore from "../../stores/UserStore.tsx";
import ProfileCustomizationNavigationStore from "ProfileCustomizationNavigationStore.tsx";

require = fn;
const UserSettingsSections = fn(1071).UserSettingsSections;
const constants = fn(1081).ProfileCustomizationSubsection;
const UserProfileSettingsStore = fn(8716);
const size = fn(2);
const result = size.fileFinishedImporting("modules/profile_customization/openProfileSettings.tsx");

export function openProfileSettings(arg0) {
  ({ guild, analyticsLocations, isWYSIWYGEnabled } = arg0);
  ({ scrollPosition, initialTab } = arg0);
  if (null != guild) {
    const guildIdentitySettings = GuildIdentityActionCreators.initGuildIdentitySettings(guild.id);
  }
  if (null != guild) {
    let USER_PROFILE = constants.GUILD;
  } else {
    USER_PROFILE = constants.USER_PROFILE;
  }
  ProfileCustomizationNavigationStore.setState({ subsection: USER_PROFILE, scrollPosition });
  openUserSettings.openUserSettings({ screen: UserSettingsSections.PROFILE_CUSTOMIZATION, params: { initialTab } });
  const obj2 = { screen: UserSettingsSections.PROFILE_CUSTOMIZATION, params: { initialTab } };
}
