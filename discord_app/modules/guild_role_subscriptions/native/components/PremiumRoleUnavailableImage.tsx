// === Module 18854: PremiumRoleUnavailableImage ===

// Module 18854 (PremiumRoleUnavailableImage)
import nativeDefault from "native" /* 575 */;
import FastImageDefault from "FastImage" /* 6023 */;
import assetHelpers from "assetHelpers" /* 7024 */;
import _modDef18855 from "module_18855" /* 18855 */;
import _modDef18856 from "module_18856" /* 18856 */;
import noop from "module_19" /* 19 */;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
let obj = { 1: null, 2: { uri: _modDef18855 }, 3: null };
let obj2 = { uri: _modDef18855 };
obj[2] = { uri: _modDef18855 };
let obj3 = { uri: _modDef18855 };
obj[3] = { uri: _modDef18856 };
const createStyles = fn(5299);
const obj6 = { image: { width: 311, height: 205.5 }, box: null };
const rect = { position: "absolute", top: 0, left: 0, right: 0, height: 180, borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
obj6.box = rect;
let closure_7 = createStyles.createStyles(obj6);
const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_role_subscriptions/native/components/PremiumRoleUnavailableImage.tsx");

export function PremiumRoleUnavailableImage() {
  const tmp = closure_7();
  obj = { style: tmp.image, children: null };
  items = [React4(View, { style: tmp.box }), ];
  const obj3 = { source: null, style: null };
  const obj2 = { style: tmp.box };
  const tmp2 = FastImageDefault;
  obj3.source = assetHelpers.getAssetSource(obj);
  obj3.style = tmp.image;
  items[1] = React4(tmp2, obj3);
  obj.children = items;
  return hasOwnProperty(View, obj);
}