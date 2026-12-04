// === Module 5922: Linking ===

// Module 5922 (Linking)
import _mod17 from "module_17" /* 17 */;
import handleURL from "handleURL" /* 5919 */;
import size from "module_2" /* 2 */;

const Linking = _mod17.Linking;
const result = size.fileFinishedImporting("lib/native/Linking.tsx");

export default {
  openURL(arg0, arg1) {
    let flag = arg2;
    if (arg2 === undefined) {
      flag = true;
    }
    const merged = Object.assign(arg3);
    handleURL.default(arg0, arg1, { allowExternal: flag });
  },
  openURLExternally(href, EXTERNAL) {
    handleURL.default(href, EXTERNAL, { forceExternalBrowser: true });
  },
  performURLNavigation(href) {
    Linking.openURL(href).catch(() => {

    });
  }
};