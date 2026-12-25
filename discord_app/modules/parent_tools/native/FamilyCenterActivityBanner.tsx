// discord_app/modules/parent_tools/native/FamilyCenterActivityBanner.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import _modDef2935 from "../FamilyCenter.messages.js";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import assetHelpers from "../../../design/components/mana-assets/native/assetHelpers.native.tsx";
import useUserLinks from "../hooks/useUserLinks.tsx";
import useAgeSpecificText from "../hooks/useAgeSpecificText.tsx";
import useIsParentExperienceDefault from "../hooks/useIsParentExperience.tsx";
import _modDef17399 from "../../../../discord_assets/assets/images/native/parent_tools/family_center_activity_banner_image_parent-2x.png.js";
import _modDef17400 from "../../../../discord_assets/assets/images/native/parent_tools/family_center_activity_banner_image_parent-3x.png.js";
import _modDef17401 from "../../../../discord_assets/assets/images/native/parent_tools/family_center_activity_banner_image_teen-2x.png.js";
import _modDef17402 from "../../../../discord_assets/assets/images/native/parent_tools/family_center_activity_banner_image_teen-3x.png.js";
import FamilyCenterBannerButton from "FamilyCenterBannerButton.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function FamilyCenterActivityBannerButton() {
  const tmp = closure_8();
  const hasActiveLinks = useUserLinks.useHasActiveLinks();
  const tmp5 = useIsParentExperienceDefault();
  let tmp6 = null;
  if (!obj2.useHasMaxConnections()) {
    if (tmp5) {
      tmp6 = null;
    }
    const obj3 = { style: tmp.container, children: null };
    let tmp7Result1 = FamilyCenterBannerButton;
    tmp7Result1 = React4(
      tmp5 ? tmp7Result1.FamilyCenterParentQRCodeButton : tmp7Result1.FamilyCenterTeenQRCodeButton,
      {},
    );
    obj3.children = tmp7Result1;
    React4(View, obj3);
  }
  return tmp6;
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
let obj = { 1: null, 2: { uri: _modDef17399 }, 3: null };
let obj2 = { uri: _modDef17399 };
obj[2] = { uri: _modDef17399 };
let obj3 = { uri: _modDef17399 };
obj[3] = { uri: _modDef17400 };
let obj5 = { 1: null, 2: null, 3: null };
let obj4 = { uri: _modDef17400 };
obj5[1] = { uri: _modDef17401 };
const obj6 = { uri: _modDef17401 };
obj5[2] = { uri: _modDef17401 };
const obj7 = { uri: _modDef17401 };
obj5[3] = { uri: _modDef17402 };
let createStyles = fn(5398);
let closure_8 = createStyles.createStyles({ container: { width: "100%" } });
createStyles = fn(5398);
const obj11 = { container: null, art: null, header: null, description: null };
const obj8 = { uri: _modDef17402 };
obj11.container = {
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  marginTop: 16,
  padding: 24,
  alignItems: "center",
  borderRadius: nativeDefault.radii.md,
  elevation: 2,
};
const obj12 = {
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  marginTop: 16,
  padding: 24,
  alignItems: "center",
  borderRadius: nativeDefault.radii.md,
  elevation: 2,
};
obj11.art = { maxWidth: 243, maxHeight: 119, marginBottom: nativeDefault.space.PX_8 };
const obj13 = { maxWidth: 243, maxHeight: 119, marginBottom: nativeDefault.space.PX_8 };
obj11.header = { marginBottom: nativeDefault.space.PX_8, textAlign: "center" };
obj11.description = { textAlign: "center" };
let closure_10 = createStyles.createStyles(obj11);
let size = fn(2);
const result = size.fileFinishedImporting("modules/parent_tools/native/FamilyCenterActivityBanner.tsx");

export default function FamilyCenterActivityBanner() {
  const tmp2 = useIsParentExperienceDefault();
  const tmp3 = closure_10();
  obj = useUserLinks;
  const hasMaxConnections = obj.useHasMaxConnections();
  const intl = util.intl;
  const obj2 = useAgeSpecificText;
  const intl2 = util.intl;
  const ageSpecificText = obj2.useAgeSpecificText(intl.string(_modDef2935["T7GyW+"]), intl2.string(_modDef2935.goKE2b));
  const stringResult = intl.string(_modDef2935["T7GyW+"]);
  const intl3 = util.intl;
  const obj3 = useAgeSpecificText;
  const intl4 = util.intl;
  const obj4 = { style: tmp3.container, children: null };
  const ageSpecificText1 = obj3.useAgeSpecificText(
    intl3.format(_modDef2935.MXjDSv, { articleLink: "https://support.discord.com/hc/articles/14155060633623" }),
    intl4.format(_modDef2935.EMCf6j, { articleLink: "https://support.discord.com/hc/articles/14155043715735" }),
  );
  const formatResult = intl3.format(_modDef2935.MXjDSv, {
    articleLink: "https://support.discord.com/hc/articles/14155060633623",
  });
  obj5 = assetHelpers;
  const size = { source: obj5.getAssetSource(tmp2 ? obj : obj5), style: tmp3.art, width: null, height: null };
  let num = 243;
  if (tmp2) {
    num = 185;
  }
  size.width = num;
  let num2 = 119;
  if (tmp2) {
    num2 = 125;
  }
  size.height = num2;
  items = [
    React4(FastImageDefault, size),
    React4(Text_Text.Text, { style: tmp3.header, variant: "heading-lg/semibold", children: ageSpecificText }),
    React4(Text_Text.Text, {
      style: tmp3.description,
      variant: "body-sm/medium",
      color: "text-muted",
      children: ageSpecificText1,
    }),
  ];
  let tmp12Result = null;
  if (!hasMaxConnections) {
    tmp12Result = React4(FamilyCenterActivityBannerButton, {});
  }
  items[3] = tmp12Result;
  obj4.children = items;
  return hasOwnProperty(View, obj4);
}
