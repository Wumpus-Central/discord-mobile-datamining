// === Module 16789: SameAsDeviceThemeUtils ===

// Module 16789 (SameAsDeviceThemeUtils)
import ClientThemesUtils from "ClientThemesUtils" /* 1240 */;
import shared from "shared" /* 5158 */;
import HexagonCampaignUtils from "HexagonCampaignUtils" /* 5179 */;
import ThemeActionCreators from "ThemeActionCreators" /* 5211 */;
import UserSettingsActionCreatorsDefault from "UserSettingsActionCreators" /* 5539 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5175 */;
import ThemeStore from "ThemeStore" /* 1192 */;

require = fn;
const ThemeConstants = fn(1195);
({ SystemTheme: hasOwnProperty, SystemThemeState: closure_6 } = ThemeConstants);
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_settings/appearance/SameAsDeviceThemeUtils.tsx");

export function enableSameAsDeviceTheme(customUserThemeSettings) {
  const result = UserSettingsActionCreatorsDefault.setShouldSyncAppearanceSettings(false);
  if (null == ThemeStore.getSyncedClientTheme(constants.LIGHT)) {
    if (null == ThemeStore.getSyncedClientTheme(constants.DARK)) {
      const theme = ThemeStore.theme;
      let customThemeBaseTheme = theme;
      if (null != customUserThemeSettings) {
        customThemeBaseTheme = ClientThemesUtils.getCustomThemeBaseTheme(theme);
      }
      const tmp8 = shared.isThemeDark(customThemeBaseTheme) ? constants.DARK : constants.LIGHT;
      const gradientPreset = ClientThemesBackgroundStore.gradientPreset;
      if (gradientPreset != null) {
        const id = gradientPreset.id;
      }
      if (ClientThemesBackgroundStore.isPreview) {
        HexagonCampaignUtils;
      }
      const obj5 = {};
      obj5[tmp8] = customThemeBaseTheme;
      const result1 = ThemeActionCreators.updateThemePreferences(obj5);
      if (null != customUserThemeSettings) {
        const obj6 = { customUserThemeSettings };
        const result2 = ThemeActionCreators.updateSyncedClientTheme(tmp8, obj6);
        const tmp6Result6 = ThemeActionCreators;
      } else if (null != tmp10) {
        const obj7 = { backgroundGradientPresetId: tmp10 };
        const result3 = ThemeActionCreators.updateSyncedClientTheme(tmp8, obj7);
        const tmp6Result7 = ThemeActionCreators;
      } else {
        const obj8 = { theme: customThemeBaseTheme };
        const result4 = ThemeActionCreators.updateSyncedClientTheme(tmp8, obj8);
        const tmp6Result8 = ThemeActionCreators;
      }
      const tmp6Result5 = ThemeActionCreators;
    }
  }
  const result5 = ThemeActionCreators.setSameAsDeviceThemeEnabled(true);
  ThemeActionCreators.setUseSystemTheme(constants2.ON);
}
export function disableSameAsDeviceTheme() {
  ThemeActionCreators.setUseSystemTheme(constants2.OFF);
  const result = ThemeActionCreators.setSameAsDeviceThemeEnabled(false);
}