// discord_app/modules/activities/native/getNativeDiscordCustomTheme.tsx
import native from "../../../../discord_common/js/packages/tokens/native.tsx";
import ClientThemesTypes from "../../client_themes/ClientThemesTypes.tsx";
import ColorUtils from "../../../utils/ColorUtils.tsx";
import shared from "../../../design/shared.tsx";
import client_themes_ClientThemesUtils from "../../client_themes/native/ClientThemesUtils.tsx";
import MobileThemesUtils from "../../client_themes/native/MobileThemesUtils.tsx";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";
import ClientThemesBackgroundStore from "../../client_themes/ClientThemesBackgroundStore.tsx";

const nativeDefault = native;

require = fn;
const values = Object.values(nativeDefault.colors);
const found = values.filter((item) => {
  const internal = nativeDefault.internal;
  return "gradient" in native.SemanticColor[internal.getSemanticColorName(internal, item)];
});
let closure_5 = found.map((token) => {
  const obj = { token, property: null };
  const internal = nativeDefault.internal;
  const formatted = internal.getSemanticColorName(token).toLowerCase();
  obj.property = "--" + formatted.replaceAll("_", "-");
  return obj;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/activities/native/getNativeDiscordCustomTheme.tsx");

export default function getNativeDiscordCustomTheme() {
  let gradientPreset = MobileThemesUtils.getCustomBackgroundGradient();
  if (gradientPreset == null) {
    gradientPreset = ClientThemesBackgroundStore.gradientPreset;
  }
  if (null == gradientPreset) {
    return null;
  } else {
    const tmp27 = gradientPreset.type === ClientThemesTypes.ClientThemeType.CUSTOM_BACKGROUND_GRADIENT;
    const gradientHexColors = client_themes_ClientThemesUtils.getGradientHexColors(gradientPreset);
    if (tmp27) {
      let gradientColorStops = gradientPreset.customThemeSettings.gradientColorStops;
    } else {
      colors = gradientPreset.colors;
      gradientColorStops = colors.map((stop) => stop.stop);
    }
    const mapped = gradientHexColors.map((item, index) => {
      let combined = item;
      if (gradientColorStops.length === gradientHexColors.length) {
        const _HermesInternal = HermesInternal;
        combined = "" + item + " " + tmp[index] + "%";
      }
      return combined;
    });
    if (1 === mapped.length) {
      mapped.push(mapped[0]);
    }
    const tmpResult = client_themes_ClientThemesUtils;
    const gradientAngle = client_themes_ClientThemesUtils.getGradientAngle(gradientPreset);
    let _HermesInternal = HermesInternal;
    let combined = "linear-gradient(" + gradientAngle + "deg, " + mapped.join(", ") + ")";
    const tmpResult6 = client_themes_ClientThemesUtils;
    const isThemeDarkResult = shared.isThemeDark(gradientPreset.theme);
    const tmpResult7 = shared;
    const OverlayColors = client_themes_ClientThemesUtils.OverlayColors;
    const hexToRgbResult = ColorUtils.hexToRgb(isThemeDarkResult ? OverlayColors.DARK : OverlayColors.LIGHT);
    const r = hexToRgbResult.r;
    ({ g, b } = hexToRgbResult);
    const tmpResult8 = ColorUtils;
    const _HermesInternal2 = HermesInternal;
    const combined1 =
      "rgb(" +
      r +
      " " +
      g +
      " " +
      b +
      " / " +
      1 -
      client_themes_ClientThemesUtils.getGradientShare(gradientPreset, gradientPreset.theme) +
      ")";
    const tmpResult9 = client_themes_ClientThemesUtils;
    let str13 = "light";
    if (isThemeDarkResult) {
      str13 = "dark";
    }
    const obj2 = {
      gradient: client_themes_ClientThemesUtils.getGradientThemeMetadata(str13, gradientPreset),
      saturation: null,
      contrast: null,
    };
    ({ saturation: obj7.saturation, contrast: obj7.contrast } = AccessibilityStore);
    const obj3 = {
      "--custom-theme-background": combined,
      "--custom-theme-primary-color": gradientHexColors[0],
      "--custom-theme-secondary-color": gradientHexColors[gradientHexColors.length - 1],
      "--background-gradient-chat": null,
    };
    const _HermesInternal3 = HermesInternal;
    obj3["--background-gradient-chat"] =
      "linear-gradient(" + combined1 + ", " + combined1 + ") fixed 0 0 / cover, " + combined + " fixed 0 0 / cover";
    for (const item10103 of closure_5) {
      ({ property, token } = item10103);
      let internal = nativeDefault.internal;
      obj3[property] = internal.resolveSemanticColor(gradientPreset.theme, token, obj2);
      continue;
    }
    const obj4 = {
      classNames: tmp27 ? ["custom-theme-background", "custom-client-theme"] : ["custom-theme-background"],
      variables: obj3,
    };
    return obj4;
  }
}
