// discord_app/modules/user_profile/hooks/native/useUserProfileFloatingNavBarColors.tsx
import _modDef671 from "../../../../../_runtime/metro/00671__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/hooks/native/useUserProfileFloatingNavBarColors.tsx");

export default function useUserProfileFloatingNavBarColors(arg0) {
  ({ theme, primaryColor, secondaryColor } = arg0);
  let gradientSecondaryBackground;
  importDefault = undefined;
  let token;
  const userProfileColors = gradientSecondaryBackground(token[1]).useUserProfileColors({
    theme,
    primaryColor,
    secondaryColor,
  });
  gradientSecondaryBackground = userProfileColors.gradientSecondaryBackground;
  ({ containerBackground, containerBorderColor } = userProfileColors);
  let obj = gradientSecondaryBackground(token[1]);
  const tmp = gradientSecondaryBackground;
  if (!obj2.isThemeLight(theme)) {
    let tmp5 = containerBackground;
  } else {
    tmp5 = null;
    if (null != primaryColor) {
      tmp5 = null;
    }
  }
  importDefault = tmp5;
  obj2 = gradientSecondaryBackground(token[2]);
  token = tmp(token[3]).useToken(require("native").colors.BACKGROUND_SURFACE_HIGH);
  let obj3 = { baseColor: null, borderColor: containerBorderColor, gradientProps: null };
  items = [token, gradientSecondaryBackground, tmp5];
  obj3.baseColor = noop.useMemo(() => {
    if (null == c1) {
      let hexResult1 = token;
    } else {
      const obj = _modDef671;
      const obj2 = _modDef671(c1);
      const hexResult = _modDef671(c1).hex("rgb");
      const obj3 = _modDef671(c1);
      hexResult1 = obj.mix(gradientSecondaryBackground, hexResult, _modDef671(c1).alpha(), "rgb").hex("rgb");
      const mixResult = obj.mix(gradientSecondaryBackground, hexResult, _modDef671(c1).alpha(), "rgb");
    }
    return hexResult1;
  }, items);
  const items1 = [gradientSecondaryBackground];
  obj3.gradientProps = noop.useMemo(() => {
    const obj = { start: { x: 0, y: 0 }, end: { x: 0, y: 1 }, colors: null };
    const obj2 = _modDef671(gradientSecondaryBackground);
    items = [_modDef671(gradientSecondaryBackground).alpha(0).hex()];
    const alphaResult = _modDef671(gradientSecondaryBackground).alpha(0);
    const obj4 = _modDef671(gradientSecondaryBackground);
    items[1] = _modDef671(gradientSecondaryBackground).alpha(1).hex();
    obj.colors = items;
    return obj;
  }, items1);
  return obj3;
}
