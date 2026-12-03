// === Module 17104: SoundboardVolumeSetting ===

// Module 17104 (SoundboardVolumeSetting)
import util from "util" /* 1112 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7596 */;
import SettingsConstants from "SettingsConstants" /* 8379 */;
import SoundboardActionCreators from "SoundboardActionCreators" /* 11599 */;
import SoundboardUtils from "SoundboardUtils" /* 14194 */;
import SettingBuilders from "SettingBuilders" /* 11619 */;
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