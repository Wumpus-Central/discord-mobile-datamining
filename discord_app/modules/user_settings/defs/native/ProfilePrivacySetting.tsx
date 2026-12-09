// discord_app/modules/user_settings/defs/native/ProfilePrivacySetting.tsx
import util from "../../../../intl/index.native.tsx";
import preloaded_user_settings from "../../../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/preloaded_user_settings.tsx";
import asyncRequireImpl from "../../../../../_runtime/02125_asyncRequireImpl.js";
import UserSettings from "../../UserSettings.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import SettingsConstants from "../../core/native/SettingsConstants.tsx";
import useProfilePrivacyLock from "../../../age_assurance/age_notice/useProfilePrivacyLock.tsx";
import ActivityPrivacyUpsellUtils from "../../../activity_privacy/ActivityPrivacyUpsellUtils.tsx";
import SettingBuilders from "../../../settings/native/renderer/SettingBuilders.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const radio = SettingBuilders.createRadio({
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t.Qnf32C);
  },
  parent: SettingsConstants.MobileUserSettings.DATA_AND_PRIVACY,
  useValue() {
    const ProfileVisibility = UserSettings.ProfileVisibility;
    return ProfileVisibility.useSetting();
  },
  onValueChange(arg0) {
    const NumberResult = Number(arg0);
    const ProfileVisibility = UserSettings.ProfileVisibility;
    const setting = ProfileVisibility.getSetting();
    const ProfileVisibility2 = UserSettings.ProfileVisibility;
    ProfileVisibility2.updateSetting(NumberResult);
    const profileToActivityUpsell = ActivityPrivacyUpsellUtils.computeProfileToActivityUpsell(setting, NumberResult);
    if (null != profileToActivityUpsell) {
      ({
        direction: obj3.direction,
        affectedGuildIds: obj3.affectedGuildIds,
        settingName: obj3.settingName,
        mappedActivityValue: obj3.mappedActivityValue,
      } = profileToActivityUpsell);
      ActionSheetActionCreatorsDefault.openLazy(
        asyncRequireImpl(16829, dependencyMap.paths),
        "ProfileToActivityPrivacyUpsellActionSheet",
        { direction: null, affectedGuildIds: null, settingName: null, mappedActivityValue: null },
      );
      const obj4 = { direction: null, affectedGuildIds: null, settingName: null, mappedActivityValue: null };
    }
  },
  useOptions() {
    const isProfilePrivacyLocked = useProfilePrivacyLock.useIsProfilePrivacyLocked();
    const obj2 = { label: null, subLabel: null, value: null, disabled: null };
    const intl = util.intl;
    obj2.label = intl.string(util.t.Boxc8R);
    const intl2 = util.intl;
    obj2.subLabel = intl2.string(util.t["nLj+nc"]);
    obj2.value = preloaded_user_settings.ProfileVisibility.FRIENDS_AND_ALL_GUILDS;
    obj2.disabled = isProfilePrivacyLocked;
    items = [obj2, ,];
    const obj3 = { label: null, subLabel: null, value: null, disabled: null };
    const intl3 = util.intl;
    obj3.label = intl3.string(util.t.YOIKBt);
    const intl4 = util.intl;
    obj3.subLabel = intl4.string(util.t.y0JZ4s);
    obj3.value = preloaded_user_settings.ProfileVisibility.FRIENDS_AND_SMALL_GUILDS;
    obj3.disabled = isProfilePrivacyLocked;
    items[1] = obj3;
    const obj4 = { label: null, subLabel: null, value: null, disabled: null };
    const intl5 = util.intl;
    obj4.label = intl5.string(util.t.u0nlJv);
    const intl6 = util.intl;
    obj4.subLabel = intl6.string(util.t["4jnKHu"]);
    obj4.value = preloaded_user_settings.ProfileVisibility.FRIENDS_ONLY;
    obj4.disabled = isProfilePrivacyLocked;
    items[2] = obj4;
    return items;
  },
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ProfilePrivacySetting.tsx");

export default radio;
