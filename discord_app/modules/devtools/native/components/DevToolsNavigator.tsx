// discord_app/modules/devtools/native/components/DevToolsNavigator.tsx
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import ModalActionCreatorsDefault from "../../../../actions/ModalActionCreators.tsx";
import Types from "../../../main_tabs_v2/Types.tsx";
import HeaderShared from "../../../main_tabs_v2/native/shared_components/HeaderShared.tsx";
import SettingHookHarnessDefault from "../../../settings/native/renderer/SettingHookHarness.tsx";
import DevToolsContentDefault from "DevToolsContent.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty, Fragment: closure_6 } = jsxProd);
const NativeStackNavigator = fn(10465);
const Navigator = NativeStackNavigator.createNativeStackNavigator();
let closure_8 = noop.memo(function DevToolsNavigator(screenKey) {
  let str = screenKey.screenKey;
  _require = undefined;
  _require = require("Navigator").useAccessibilityNativeStackOptions();
  items = [closure_4(SettingHookHarnessDefault, {})];
  if (str == null) {
    str = "home";
  }
  let obj2 = { children: null };
  const obj3 = {
    initialRouteName: str,
    screenOptions(navigation) {
      const obj = {
        headerTitle(children) {
          const merged = Object.assign(children, Object.assign({ children: 0 }));
          const merged1 = Object.assign(merged);
          return closure_1_4(closure_1_0(closure_1_2[6]).GenericHeaderTitle, { title: children.children });
        },
        headerLeft: HeaderShared.getRenderModalCloseImage(navigation.navigation),
        headerTitleAlign: "center",
      };
      let merged = Object.assign(closure_0);
      return obj;
    },
    children: null,
  };
  let obj = require("Navigator");
  const items1 = [
    closure_4(Navigator.Screen, {
      name: "home",
      component: DevToolsContentDefault,
      options() {
        return {
          headerTitle() {
            const obj = { style: { flexDirection: "row" }, children: null };
            items = [closure_1_4(closure_1_0(12272).HammerIcon, { size: "sm" })];
            const obj2 = {
              style: { marginLeft: closure_1_1(575).space.PX_8 },
              variant: "heading-sm/semibold",
              color: "mobile-text-heading-primary",
              children: "DevTools",
            };
            items[1] = closure_1_4(closure_1_0(5670).Text, obj2);
            obj.children = items;
            return closure_1_5(closure_1_3, obj);
          },
          title: "DevTools",
        };
      },
    }),
    ,
  ];
  let merged = Object.assign(tmp(17388).DevToolsScreens);
  let merged1 = Object.assign(tmp(17388).PerformanceTestingScreens);
  const entries = Object.entries({});
  items1[1] = entries.map((item) => {
    [tmp] = item;
    let tmp3 = null;
    if (null != tmp2) {
      const obj = {
        name: tmp,
        children: tmp2,
        options() {
          return { title };
        },
      };
      tmp3 = closure_1_4(Navigator.Screen, obj, tmp);
    }
    return tmp3;
  });
  const obj4 = {
    name: "home",
    component: DevToolsContentDefault,
    options() {
      return {
        headerTitle() {
          const obj = { style: { flexDirection: "row" }, children: null };
          items = [closure_1_4(closure_1_0(12272).HammerIcon, { size: "sm" })];
          const obj2 = {
            style: { marginLeft: closure_1_1(575).space.PX_8 },
            variant: "heading-sm/semibold",
            color: "mobile-text-heading-primary",
            children: "DevTools",
          };
          items[1] = closure_1_4(closure_1_0(5670).Text, obj2);
          obj.children = items;
          return closure_1_5(closure_1_3, obj);
        },
        title: "DevTools",
      };
    },
  };
  const obj5 = {};
  const designSystemScreens = require("SettingRendererUtils").getDesignSystemScreens();
  items1[2] = designSystemScreens.map((item) => {
    [, tmp] = item;
    return closure_4(
      Screen.Screen,
      {
        name: tmp.route,
        getComponent: tmp.getComponent,
        options(navigation) {
          let str = closure_0(dependencyMap[5]).getCachedSettingTitle(closure_1_0);
          if (str == null) {
            str = "Design System";
          }
          const obj2 = { title: str, headerLeft: null };
          const obj = closure_0(dependencyMap[5]);
          obj2.headerLeft = closure_0(dependencyMap[6]).getRenderModalBackImage(navigation.navigation);
          return obj2;
        },
      },
      tmp.route,
    );
  });
  obj3.children = items1;
  items[1] = closure_5(Navigator.Navigator, obj3);
  obj2.children = items;
  return closure_5(closure_6, obj2);
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/devtools/native/components/DevToolsNavigator.tsx");

export function navigateToDevTools(arg0) {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  ActionSheetActionCreatorsDefault.hideActionSheet();
  const obj3 = ModalActionCreatorsDefault;
  const obj4 = { screenKey: obj.screenKey };
  obj3.pushLazy(() => Promise.resolve(closure_1_8), obj4, "DevToolsNavigator", {
    trigger: Types.ModalOpenTrigger.USER_INTERACTION,
  });
}
