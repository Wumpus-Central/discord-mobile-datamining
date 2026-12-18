// discord_app/modules/share/native/ShareNavigator.tsx
import util from "../../../intl/index.native.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
const constants = { SHARE: "share", DESCRIPTION: "description" };
const size = fn(2);
const result = size.fileFinishedImporting("modules/share/native/ShareNavigator.tsx");

export default function ShareNavigator(sharedContent) {
  sharedContent = sharedContent.sharedContent;
  const appEntryKey = sharedContent.appEntryKey;
  const onClose = sharedContent.onClose;
  items = [sharedContent, appEntryKey, onClose];
  const navigatorScreens = sharedContent(onClose[2]).useNavigatorScreens(() => {
    let obj = { [closure_2_4.SHARE]: obj2 };
    const obj3 = { title: null, render: null };
    const intl = util.intl;
    obj3.title = intl.string(util.t["5S2AK+"]);
    obj3.render = function render(arg0, arg1) {
      const navigation = arg1;
      closure_1 = arg0;
      const obj = {};
      const merged = Object.assign(arg0);
      obj.onSave = function onSave(arg0) {
        closure_1.onSave(arg0);
        navigation.goBack();
      };
      return closure_1_3(appEntryKey(onClose[5]), obj);
    };
    obj[constants.DESCRIPTION] = obj3;
    return obj;
  }, items);
  return jsx(sharedContent(onClose[2]).Navigator, {
    screens: navigatorScreens,
    initialRouteName: constants.SHARE,
    useContainer: false,
  });
}
