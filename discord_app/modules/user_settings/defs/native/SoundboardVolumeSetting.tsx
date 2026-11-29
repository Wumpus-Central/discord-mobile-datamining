// === Module 16879: SoundboardVolumeSetting ===

// Module 16879 (SoundboardVolumeSetting)
import util from "util" /* 1112 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 6380 */;
import SettingsConstants from "SettingsConstants" /* 9556 */;
import SoundboardUtils from "SoundboardUtils" /* 10406 */;
import SoundboardActionCreators from "SoundboardActionCreators" /* 10408 */;
import SettingBuilders from "SettingBuilders" /* 11972 */;
import size from "module_2" /* 2 */;

const volumeSlider = SettingBuilders.createVolumeSlider({
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t.kbFsAD);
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