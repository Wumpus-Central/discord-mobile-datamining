// discord_app/modules/guild_role_subscriptions/native/components/UnavailableNotice.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import PremiumRoleUnavailableImage from "PremiumRoleUnavailableImage.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const createStyles = fn(5244);
let obj2 = {
  container: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW },
  brightTitle: null,
  unavailableContainer: null,
  unavailableInfo: null,
  unavailableDescription: null,
  joinCtaTitle: null,
};
const obj3 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
obj2.brightTitle = { color: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY };
obj2.unavailableContainer = { justifyContent: "center" };
obj2.unavailableInfo = { alignItems: "center", justifyContent: "center" };
obj2.unavailableDescription = { marginTop: 8, marginHorizontal: 16, textAlign: "center" };
obj2.joinCtaTitle = { alignSelf: "center", marginTop: 16, paddingHorizontal: 24, textAlign: "center" };
let closure_5 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_role_subscriptions/native/components/UnavailableNotice.tsx");

export default function UnavailableNotice(brightTitle) {
  brightTitle = brightTitle.brightTitle;
  ({ title, description } = brightTitle);
  const tmp = closure_5();
  const obj = { style: null, children: null };
  items = [,];
  ({ container: arr[0], unavailableContainer: arr[1] } = tmp);
  obj.style = items;
  const obj2 = { style: tmp.unavailableInfo, children: null };
  const items1 = [React3(PremiumRoleUnavailableImage.PremiumRoleUnavailableImage, {}), ,];
  const items2 = [tmp.joinCtaTitle];
  if (brightTitle) {
    brightTitle = tmp.brightTitle;
  }
  items2[1] = brightTitle;
  items1[1] = React3(Text_Text.Text, {
    variant: "heading-lg/semibold",
    color: "text-default",
    style: items2,
    children: title,
  });
  items1[2] = React3(Text_Text.Text, {
    style: tmp.unavailableDescription,
    variant: "body-sm/medium",
    color: "text-default",
    children: description,
  });
  obj2.children = items1;
  obj.children = React4(View, obj2);
  return React3(View, obj);
}
