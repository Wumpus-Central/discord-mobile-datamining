// === Module 17864: SoundboardVolumeSetting ===

// Module 17864 (SoundboardVolumeSetting)
import util from "util" /* 1114 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7861 */;
import SettingsConstants from "SettingsConstants" /* 8658 */;
import SoundboardActionCreators from "SoundboardActionCreators" /* 12286 */;
import SoundboardUtils from "SoundboardUtils" /* 14869 */;
import SettingBuilders from "SettingBuilders" /* 12307 */;
import size from "module_2" /* 2 */;

const volumeSlider = SettingBuilders.createVolumeSlider({
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t.wQKOBb);
  },
  parent: SettingsConstants.MobileUserSettings.VOICE,
  maximum: 100,
  useValue: SoundboardUtils.getAmplitudinalSoundboardVolume,
  onValueChange(volume) {
    items = [AnalyticsLocationDefault.USER_SETTINGS];
    return SoundboardActionCreators.updateUserSoundboardVolume(volume, items);
  }
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/SoundboardVolumeSetting.tsx");

export default volumeSlider;