// discord_app/modules/game_organization_invites/native/GameOrganizationIcon.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import ImageProxyUtils from "../../image_proxy/ImageProxyUtils.tsx";
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ StyleSheet: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
let obj = { guild: fn(12211).GuildFallbackAbstractUI, character: fn(12215).CharacterFallbackAbstractUI };
const createStyles = fn(5244);
let closure_10 = createStyles.createStyles((width, borderRadius) => {
  obj = { icon: null, dimmedOverlay: null };
  const size = { width, height: width, borderRadius, overflow: "hidden" };
  obj.icon = size;
  const obj2 = {};
  const merged = Object.assign(hasOwnProperty.absoluteFillObject);
  obj2.backgroundColor = nativeDefault.unsafe_rawColors.OPACITY_BLACK_20;
  obj.dimmedOverlay = obj2;
  return obj;
});
let size = fn(2);
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationIcon.tsx");

export default function GameOrganizationIcon(iconUrl) {
  iconUrl = iconUrl.iconUrl;
  ({ size, borderRadius } = iconUrl);
  if (borderRadius === undefined) {
    borderRadius = nativeDefault.radii.sm;
  }
  let flag = iconUrl.dimmed;
  if (flag === undefined) {
    flag = false;
  }
  const tmp3 = closure_10(size, borderRadius);
  const tmp4 = _slicedToArray(noop.useState(null), 2);
  closure_1 = tmp4[1];
  [][0] = iconUrl;
  obj = { style: tmp3.icon, children: null };
  if (null != iconUrl) {
    if (iconUrl !== tmp4[0]) {
      let tmp8 = metroImportDefault;
      const obj2 = { source: null, style: null, resizeMode: "cover", accessible: false, onError: null };
      const obj3 = { uri: null };
      const tmp11 = FastImageDefault;
      const obj5 = { size };
      obj3.uri = ImageProxyUtils.getSizedImageAssetURL(iconUrl, obj5);
      obj2.source = obj3;
      obj2.style = hasOwnProperty.absoluteFill;
      obj2.onError = tmp5;
      let tmp14 = metroImportDefault(tmp11, obj2);
    }
    items = [tmp14];
    if (flag) {
      const obj6 = { pointerEvents: "none", accessible: false, style: tmp3.dimmedOverlay };
      flag = tmp8(timestampProducer, obj6);
    }
    items[1] = flag;
    obj.children = items;
    return tmp6(timestampProducer, obj);
  }
  tmp14 = metroImportDefault(obj[iconUrl.fallback], { width: size, height: size, accessible: false });
  tmp8 = metroImportDefault;
}
