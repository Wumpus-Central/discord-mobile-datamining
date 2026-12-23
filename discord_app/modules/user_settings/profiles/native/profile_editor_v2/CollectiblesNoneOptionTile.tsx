// === Module 8912: CollectiblesNoneOptionTile ===

// Module 8912 (CollectiblesNoneOptionTile)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1114 */;
import _modDef8915 from "module_8915" /* 8915 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const createStyles = fn(5396);
const obj2 = { icon: { flexShrink: 1 }, label: { flexShrink: 0, marginTop: nativeDefault.space.PX_4, paddingHorizontal: nativeDefault.space.PX_4, textAlign: "center" } };
let closure_5 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/CollectiblesNoneOptionTile.tsx");

export function CollectiblesNoneOptionTile(isGuildProfile) {
  let flag = isGuildProfile.isGuildProfile;
  ({ size, isSelected, onSelect } = isGuildProfile);
  if (flag === undefined) {
    flag = false;
  }
  const tmp = closure_5();
  const intl = util.intl;
  const string = intl.string;
  const t = util.t;
  if (flag) {
    let stringResult = string(t.CHf9iJ);
    let tmp6 = require;
  } else {
    stringResult = string(t.PoWNfe);
    tmp6 = require;
  }
  const obj = { size, isSelected, onSelect, name: stringResult, children: null };
  items = [React3(tmp6(1189).Icon, { source: _modDef8915, size: tmp6(1189).IconSizes.LARGE, style: tmp.icon, resizeMode: "contain" }), React3(tmp6(5923).Text, { variant: "body-sm/medium", color: "mobile-text-heading-primary", style: tmp.label, maxFontSizeMultiplier: 2, children: stringResult })];
  obj.children = items;
  return React4(tmp6(8913).CollectiblesOptionTile, obj);
}