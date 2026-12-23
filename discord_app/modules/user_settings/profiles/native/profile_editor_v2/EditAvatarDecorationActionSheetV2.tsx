// discord_app/modules/user_settings/profiles/native/profile_editor_v2/EditAvatarDecorationActionSheetV2.tsx
import CollectiblesItemType from "../../../../../../discord_common/js/shared/shared-constants/CollectiblesItemType.tsx";
import useShopProductItems from "../../../../collectibles/hooks/useShopProductItems.tsx";
import ProfileCustomizationUtils from "../../../../profile_customization/ProfileCustomizationUtils.tsx";
import CutoutableAvatarDecorationDefault from "../../../../collectibles/native/components/CutoutableAvatarDecoration.tsx";
import CollectiblesProductOptionTile from "CollectiblesProductOptionTile.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";

require = fn;
let jsx = fn(21).jsx;
const AvatarDecorationUtils = fn(8890);
const decorationSizeForAvatarSize = AvatarDecorationUtils.getDecorationSizeForAvatarSize(fn(1189).AvatarSizes.XXLARGE);
const OptionComponent = noop.memo(function AvatarDecorationOption(item) {
  item = item.item;
  ({ size, isSelected, onSelect } = item);
  items = [onSelect, item];
  const callback = noop.useCallback(() => onSelect(item), items);
  const obj = { skuId: item.skuId, size, isSelected, onSelect: callback, imageDescription: item.label, children: null };
  const obj2 = { avatarDecoration: item, size: Math.min(closure_5, size), animate: isSelected };
  obj.children = jsx(CutoutableAvatarDecorationDefault, {
    avatarDecoration: item,
    size: Math.min(closure_5, size),
    animate: isSelected,
  });
  return jsx(CollectiblesProductOptionTile.CollectiblesProductOptionTile, {
    skuId: item.skuId,
    size,
    isSelected,
    onSelect: callback,
    imageDescription: item.label,
    children: null,
  });
});
const size = fn(2);
let result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/EditAvatarDecorationActionSheetV2.tsx",
);

export default function EditAvatarDecorationActionSheetV2(arg0) {
  ({ user, guildId, analyticsLocations } = arg0);
  let applySelection;
  let revertSelection;
  const tmp4 = applySelection(revertSelection[5])({ user, guildId });
  const selectedSkuId = tmp4.selectedSkuId;
  applySelection = tmp4.applySelection;
  revertSelection = tmp4.revertSelection;
  const tmp5 = applySelection(revertSelection[6])(analyticsLocations);
  noop = tmp5;
  const tmp6 = null != guildId && null != applySelection(revertSelection[7])(user.avatarDecoration);
  jsx = tmp6;
  items = [revertSelection];
  const effect = noop.useEffect(() => revertSelection, items);
  const items1 = [applySelection, selectedSkuId, tmp6, tmp5];
  const callback = noop.useCallback((arg0) => {
    const purchasedItem = useShopProductItems.getPurchasedItem(arg0, "firstAvatarDecoration");
    applySelection(purchasedItem);
    let skuId;
    if (purchasedItem != null) {
      skuId = purchasedItem.skuId;
    }
    if (skuId == null) {
      skuId = selectedSkuId;
    }
    const result = ProfileCustomizationUtils.announceAvatarDecorationChange(null != skuId, closure_4);
    if (null != skuId) {
      const obj2 = { type: CollectiblesItemType.CollectiblesItemType.AVATAR_DECORATION, skuId };
      closure_3(obj2);
    }
    const tmpResult = ProfileCustomizationUtils;
  }, items1);
  let obj = {
    title: null,
    user: null,
    guildId: null,
    analyticsLocations: null,
    analyticsSource: null,
    sections: null,
    selectedSkuId: null,
    onSelect: null,
    onApply: null,
    onClose: null,
    OptionComponent: null,
  };
  const intl = selectedSkuId(tmp2[12]).intl;
  obj.title = intl.string(selectedSkuId(revertSelection[12]).t["7v0T9P"]);
  obj.user = user;
  obj.guildId = guildId;
  obj.analyticsLocations = analyticsLocations;
  obj.analyticsSource = applySelection(revertSelection[13]).EDIT_AVATAR_DECORATION_SHEET;
  obj.sections = applySelection(revertSelection[4])();
  obj.selectedSkuId = selectedSkuId;
  obj.onSelect = tmp4.selectAvatarDecoration;
  obj.onApply = callback;
  obj.onClose = revertSelection;
  obj.OptionComponent = OptionComponent;
  return jsx(selectedSkuId(revertSelection[11]).CollectiblesSelectionGridActionSheet, {
    title: null,
    user: null,
    guildId: null,
    analyticsLocations: null,
    analyticsSource: null,
    sections: null,
    selectedSkuId: null,
    onSelect: null,
    onApply: null,
    onClose: null,
    OptionComponent: null,
  });
}
