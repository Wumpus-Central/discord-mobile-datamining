// === Module 16288: UserProfileEditorV2ContentTabPages ===

// Module 16288 (UserProfileEditorV2ContentTabPages)
import util from "util" /* 1112 */;
import Constants from "Constants" /* 8677 */;
import UserProfileEditorV2MainPageDefault from "UserProfileEditorV2MainPage" /* 16289 */;
import UserProfileEditorV2WidgetsPageDefault from "UserProfileEditorV2WidgetsPage" /* 16298 */;
import UserProfileEditorV2WishlistPageDefault from "UserProfileEditorV2WishlistPage" /* 16299 */;
import size from "module_2" /* 2 */;

const UserProfileSections = Constants.UserProfileSections;
const obj = {};
obj[UserProfileSections.MAIN] = {
  renderLabel() {
    const intl = util.intl;
    return intl.string(util.t.LXw470);
  },
  Page: UserProfileEditorV2MainPageDefault
};
const obj2 = {
  renderLabel() {
    const intl = util.intl;
    return intl.string(util.t.LXw470);
  },
  Page: UserProfileEditorV2MainPageDefault
};
obj[UserProfileSections.WIDGETS] = {
  renderLabel() {
    const intl = util.intl;
    return intl.string(util.t.laViwx);
  },
  Page: UserProfileEditorV2WidgetsPageDefault
};
const obj3 = {
  renderLabel() {
    const intl = util.intl;
    return intl.string(util.t.laViwx);
  },
  Page: UserProfileEditorV2WidgetsPageDefault
};
obj[UserProfileSections.WISHLIST] = {
  renderLabel() {
    const intl = util.intl;
    return intl.string(util.t["7lZ31J"]);
  },
  Page: UserProfileEditorV2WishlistPageDefault
};
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2ContentTabPages.tsx");

export const CONTENT_TAB_PAGES = obj;