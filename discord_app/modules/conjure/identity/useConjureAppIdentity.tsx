// discord_app/modules/conjure/identity/useConjureAppIdentity.tsx
import UserStore from "../../../stores/UserStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/identity/useConjureAppIdentity.tsx");

export default function useConjureAppIdentity(arg0) {
  _require = arg0;
  items = [ConjureProjectStore];
  const items1 = [arg0];
  stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      const project = ConjureProjectStore.getProject(closure_0);
      let prop;
      if (project != null) {
        prop = project.preview_application_id;
      }
      return prop;
    },
    items1,
  );
  const obj = require("initialize");
  const application = require("ApplicationActionCreators").useApplication(stateFromStores);
  ({ data, isLoading } = application);
  const obj2 = require("ApplicationActionCreators");
  const items2 = [UserStore];
  const items3 = [stateFromStores];
  let iconURL;
  const stateFromStores1 = require("initialize").useStateFromStores(
    items2,
    () => {
      let user;
      if (null != stateFromStores) {
        user = UserStore.getUser(tmp);
      }
      let bot;
      if (user != null) {
        bot = user.bot;
      }
      let avatarURL = null;
      if (true === bot) {
        avatarURL = null;
        if (null != user.avatar) {
          avatarURL = user.getAvatarURL(undefined, 160);
        }
      }
      return avatarURL;
    },
    items3,
  );
  if (data != null) {
    iconURL = data.getIconURL(160);
  }
  if (iconURL == null) {
    iconURL = stateFromStores1;
  }
  const obj4 = { iconURL, description: null, coverURL: null, loaded: null };
  let str;
  if (data != null) {
    str = data.description;
  }
  if (str == null) {
    str = "";
  }
  obj4.description = str;
  let coverImageURL;
  if (data != null) {
    coverImageURL = data.getCoverImageURL(720);
  }
  if (coverImageURL == null) {
    coverImageURL = null;
  }
  obj4.coverURL = coverImageURL;
  let tmp6 = null == stateFromStores;
  if (!tmp6) {
    tmp6 = true !== isLoading && null != data;
    const tmp7 = true !== isLoading && null != data;
  }
  obj4.loaded = tmp6;
  return obj4;
}
export const MAX_CONJURE_APP_ICON_BYTES = 2097152;
export const CONJURE_APP_ICON_EXTENSIONS = ["png", "jpg", "jpeg", "gif", "webp"];
export const CONJURE_APP_IMAGE_TYPES = new Set(["image/png", "image/jpeg", "image/gif", "image/webp"]);
