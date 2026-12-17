// discord_app/modules/guild/native/GuildIconWithChannelType.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import native from "../../../design/void/native.tsx";
import GuildIcon from "GuildIcon.tsx";
import utils_ChannelUtils from "../../../utils/native/ChannelUtils.tsx";
import ClipView from "../../../design/components/Icon/native/ClipView.tsx";
import Pile from "../../../design/components/Pile/native/Pile.native.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const GuildIconDefault = GuildIcon;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const GuildIconWithChannelTypeSizes = { SMALL_32: "SMALL_32", LARGE_48: "LARGE_48" };
let obj2 = {};
obj2[GuildIconWithChannelTypeSizes.SMALL_32] = { pileSize: 32, guildIconSize: fn(6793).GuildIconSizes.XSMALL, typeIconSize: 12, typeIconPadding: 4, gap: 3 };
let obj3 = { pileSize: 32, guildIconSize: fn(6793).GuildIconSizes.XSMALL, typeIconSize: 12, typeIconPadding: 4, gap: 3 };
obj2[GuildIconWithChannelTypeSizes.LARGE_48] = { pileSize: 48, guildIconSize: fn(6793).GuildIconSizes.LARGE, typeIconSize: 12, typeIconPadding: nativeDefault.space.PX_4, gap: nativeDefault.space.PX_4 };
const createStyles = fn(5315);
let closure_9 = createStyles.createStyles((arg0) => {
  colors = nativeDefault.colors;
  if (arg0) {
    let BACKGROUND_MOD_STRONG = colors.ICON_OVERLAY_DARK;
    let tmp4 = importDefault;
  } else {
    BACKGROUND_MOD_STRONG = colors.BACKGROUND_MOD_STRONG;
    tmp4 = importDefault;
  }
  const obj = { typeIconWrapper: { backgroundColor: BACKGROUND_MOD_STRONG, borderRadius: tmp4(575).radii.round, width: 20 } };
  return obj;
});
let size = fn(2);
let result = size.fileFinishedImporting("modules/guild/native/GuildIconWithChannelType.tsx");

export { GuildIconWithChannelTypeSizes };
export function GuildIconWithChannelType(arg0) {
  ({ size, IconComponent } = arg0);
  ({ aria-label: tmp, channel } = arg0);
  const merged = Object.assign(arg0, Object.assign({ "aria-label": 0, size: 0, channel: 0, IconComponent: 0 }));
  typeIconSize = undefined;
  ({ guildIconSize, typeIconSize } = obj2[size]);
  const typeIconPadding = tmp4.typeIconPadding;
  const gap = tmp4.gap;
  const tmp7 = GuildIcon.ImageSizes[guildIconSize];
  closure_2 = tmp7;
  const sum = typeIconSize + 2 * typeIconPadding;
  c3 = sum;
  items = [tmp7, sum];
  const result = (tmp4.pileSize - sum - gap) / tmp7;
  const items1 = [typeIconPadding, sum];
  const memo = noop.useMemo(() => {
    items = [closure_2, c3];
    return items;
  }, items);
  const items2 = [typeIconSize];
  const memo1 = noop.useMemo(() => {
    const size = { width: _undefined, height: _undefined, padding: typeIconPadding };
    return size;
  }, items1);
  const memo2 = noop.useMemo(() => {
    const size = { width: typeIconSize, height: typeIconSize };
    return size;
  }, items2);
  if (size === obj.LARGE_48) {
    if (null == IconComponent) {
      obj2 = {};
      const merged1 = Object.assign(merged);
      obj2.size = guildIconSize;
      let tmp14Result = hasOwnProperty(GuildIconDefault, obj2);
    }
    return tmp14Result;
  }
  const diff = 1 - result;
  obj = { "aria-label": tmp, shape: ClipView.CutoutShape.Circle, size: memo, gap, depthX: diff, depthY: diff, children: null };
  const obj3 = {};
  const tmp3 = closure_9(null != IconComponent);
  const merged2 = Object.assign(merged);
  obj3.size = guildIconSize;
  const items3 = [hasOwnProperty(GuildIconDefault, obj3), ];
  const obj4 = { style: null, children: null };
  const items4 = [tmp3.typeIconWrapper, memo1];
  obj4.style = items4;
  if (null != IconComponent) {
    const obj5 = { size: "xxs", color: nativeDefault.colors.ICON_OVERLAY_LIGHT };
    let tmp15Result = hasOwnProperty(IconComponent, obj5);
  } else {
    const obj6 = { style: memo2, source: utils_ChannelUtils.getChannelIcon(channel) };
    tmp15Result = hasOwnProperty(native.Icon, obj6);
    const tmp5Result = utils_ChannelUtils;
  }
  obj4.children = tmp15Result;
  items3[1] = hasOwnProperty(View, obj4);
  obj.children = items3;
  tmp14Result = timestampProducer(Pile.Pile, obj);
}