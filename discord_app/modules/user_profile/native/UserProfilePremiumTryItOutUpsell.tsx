// === Module 16636: UserProfilePremiumTryItOutUpsell ===

// Module 16636 (UserProfilePremiumTryItOutUpsell)
import util from "util" /* 1113 */;
import UserProfileUpsellCardV2Default from "UserProfileUpsellCardV2" /* 16581 */;
import UserProfileAnimatedFloatingUpsellDefault from "UserProfileAnimatedFloatingUpsell" /* 16637 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const createStyles = fn(5204);
let obj2 = { card: { marginHorizontal: fn(7679).PROFILE_SIDE_PADDING - fn(16581).GRADIENT_BORDER_WIDTH } };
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
  obj.children = jsx(UserProfileUpsellCardV2Default, { style: tmp.card, text: null, buttonText: null, onButtonPress: null, buttonVariant: "primary" });
  return <tmp2 isVisible={isVisible}>{null}</tmp2>;
};