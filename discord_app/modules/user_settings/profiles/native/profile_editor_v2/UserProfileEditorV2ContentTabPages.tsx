// discord_app/modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2ContentTabPages.tsx
import util from "../../../../../intl/index.native.tsx";
import Constants from "../../../../user_profile/Constants.tsx";
import UserProfileEditorV2MainPageDefault from "UserProfileEditorV2MainPage.tsx";
import UserProfileEditorV2WidgetsPageDefault from "UserProfileEditorV2WidgetsPage.tsx";
import UserProfileEditorV2WishlistPageDefault from "UserProfileEditorV2WishlistPage.tsx";
import size from "../../../../../../_runtime/metro/00002__.js";

const UserProfileSections = Constants.UserProfileSections;
const obj = {};
obj[UserProfileSections.MAIN] = {
  renderLabel() {
    const intl = util.intl;
    return intl.string(util.t.LXw470);
  },
  Page: UserProfileEditorV2MainPageDefault,
};
const obj2 = {
  renderLabel() {
    const intl = util.intl;
    return intl.string(util.t.LXw470);
  },
  Page: UserProfileEditorV2MainPageDefault,
};
obj[UserProfileSections.WIDGETS] = {
  renderLabel() {
    const intl = util.intl;
    return intl.string(util.t.laViwx);
  },
  Page: UserProfileEditorV2WidgetsPageDefault,
};
const obj3 = {
  renderLabel() {
    const intl = util.intl;
    return intl.string(util.t.laViwx);
  },
  Page: UserProfileEditorV2WidgetsPageDefault,
};
obj[UserProfileSections.WISHLIST] = {
  renderLabel() {
    const intl = util.intl;
    return intl.string(util.t["7lZ31J"]);
  },
  Page: UserProfileEditorV2WishlistPageDefault,
};
const result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2ContentTabPages.tsx",
);

export const CONTENT_TAB_PAGES = obj;
