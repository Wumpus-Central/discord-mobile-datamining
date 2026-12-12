// discord_app/modules/conjure/publish/useConjureOpensExternalApp.tsx
import ConjurePublishStatusStore from "ConjurePublishStatusStore.tsx";

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/useConjureOpensExternalApp.tsx");

export default function useConjureOpensExternalApp(arg0) {
  _require = arg0;
  items = [ConjurePublishStatusStore];
  const items1 = [arg0];
  return require("initialize").useStateFromStores(
    items,
    () => {
      let publishStatus = null;
      if (null != closure_0) {
        publishStatus = ConjurePublishStatusStore.getPublishStatus(tmp);
      }
      let externalApp;
      if (publishStatus != null) {
        externalApp = publishStatus.externalApp;
      }
      let tmp5 = null != externalApp;
      if (tmp5) {
        tmp5 = true !== publishStatus.externalAppDisabled;
      }
      return tmp5;
    },
    items1,
  );
}
