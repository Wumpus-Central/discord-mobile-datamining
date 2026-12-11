// discord_app/modules/user_profile/native/UserProfilePremiumTryItOutUpsell.tsx
import util from "../../../intl/index.native.tsx";
import UserProfileUpsellCardV2Default from "UserProfileUpsellCardV2.tsx";
import UserProfileAnimatedFloatingUpsellDefault from "UserProfileAnimatedFloatingUpsell.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
const createStyles = fn(5242);
let obj2 = { card: { marginHorizontal: fn(7718).PROFILE_SIDE_PADDING - fn(16649).GRADIENT_BORDER_WIDTH } };
let closure_4 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfilePremiumTryItOutUpsell.tsx");

export default function UserProfilePremiumTryItOutUpsell(arg0) {
  ({ isVisible, onPreviewPremium } = arg0);
  const obj = { isVisible, children: null };
  const tmp = closure_4();
  const obj2 = { style: tmp.card, text: null, buttonText: null, onButtonPress: null, buttonVariant: "primary" };
  const intl = util.intl;
  obj2.text = intl.string(util.t["MswR/h"]);
  const intl2 = util.intl;
  obj2.buttonText = intl2.string(util.t.PxUx8e);
  obj2.onButtonPress = onPreviewPremium;
  obj.children = jsx(UserProfileUpsellCardV2Default, {
    style: tmp.card,
    text: null,
    buttonText: null,
    onButtonPress: null,
    buttonVariant: "primary",
  });
  return <tmp2 isVisible={isVisible}>{null}</tmp2>;
}
