// === Module 10639: openProfileSettings ===

// Module 10639 (openProfileSettings)
import openUserSettings from "openUserSettings" /* 8439 */;
import GuildIdentityActionCreators from "GuildIdentityActionCreators" /* 10641 */;
import UserStore from "UserStore" /* 1392 */;
import ProfileCustomizationNavigationStore from "ProfileCustomizationNavigationStore" /* 10640 */;

require = fn;
const UserSettingsSections = fn(1071).UserSettingsSections;
const constants = fn(1081).ProfileCustomizationSubsection;
const UserProfileSettingsStore = fn(8897);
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