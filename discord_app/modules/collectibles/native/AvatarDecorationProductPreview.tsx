// discord_app/modules/collectibles/native/AvatarDecorationProductPreview.tsx
import util from "../../../intl/index.native.tsx";
import native from "../../../design/void/native.tsx";
import useCurrentUser from "../hooks/useCurrentUser.tsx";
import useShopProductItems from "../hooks/useShopProductItems.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsx = fn(21).jsx;
const createStyles = fn(5044);
let closure_4 = createStyles.createStyles({
  fullSizePreview: { flex: 1, alignItems: "center", justifyContent: "center" },
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/collectibles/native/AvatarDecorationProductPreview.tsx");

export default function AvatarDecorationProductPreview(product) {
  const tmp = closure_4();
  const currentUser = useCurrentUser.useCurrentUser();
  const firstAvatarDecoration = useShopProductItems.useShopProductItems(product.product).firstAvatarDecoration;
  let tmp5 = null;
  if (null != firstAvatarDecoration) {
    const obj3 = {
      style: tmp.fullSizePreview,
      pointerEvents: "box-none",
      accessibilityLabel: null,
      accessibilityRole: "image",
      accessible: true,
      children: null,
    };
    const intl = util.intl;
    const obj4 = { a11y_text: firstAvatarDecoration.label };
    obj3.accessibilityLabel = intl.formatToPlainString(util.t.Do2lxE, obj4);
    const obj5 = {
      user: currentUser,
      guildId: "isArray",
      size: native.AvatarSizes.GIFT_START,
      avatarDecoration: firstAvatarDecoration,
      animate: false,
    };
    obj3.children = jsx(native.Avatar, {
      user: currentUser,
      guildId: "isArray",
      size: native.AvatarSizes.GIFT_START,
      avatarDecoration: firstAvatarDecoration,
      animate: false,
    });
    tmp5 = (
      <View
        style={tmp.fullSizePreview}
        pointerEvents="box-none"
        accessibilityLabel={null}
        accessibilityRole="image"
        accessible
      >
        {null}
      </View>
    );
  }
  return tmp5;
}
