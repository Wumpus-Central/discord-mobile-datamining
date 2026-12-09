// discord_app/modules/conjure/identity/useConjureAppIdentity.tsx
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/identity/useConjureAppIdentity.tsx");

export default function useConjureAppIdentity(arg0) {
  _require = arg0;
  items = [ConjureProjectStore];
  const items1 = [arg0];
  const stateFromStores = require("initialize").useStateFromStores(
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
  const data = require("ApplicationActionCreators").useApplication(stateFromStores).data;
  let iconURL;
  if (data != null) {
    iconURL = data.getIconURL(160);
  }
  if (iconURL == null) {
    iconURL = null;
  }
  const obj3 = { iconURL, description: null, coverURL: null };
  let str;
  if (data != null) {
    str = data.description;
  }
  if (str == null) {
    str = "";
  }
  obj3.description = str;
  let coverImageURL;
  if (data != null) {
    coverImageURL = data.getCoverImageURL(720);
  }
  if (coverImageURL == null) {
    coverImageURL = null;
  }
  obj3.coverURL = coverImageURL;
  return obj3;
}
export const MAX_CONJURE_APP_ICON_BYTES = 2097152;
export const CONJURE_APP_ICON_EXTENSIONS = ["png", "jpg", "jpeg", "gif", "webp"];
export const CONJURE_APP_IMAGE_TYPES = new Set(["image/png", "image/jpeg", "image/gif", "image/webp"]);
