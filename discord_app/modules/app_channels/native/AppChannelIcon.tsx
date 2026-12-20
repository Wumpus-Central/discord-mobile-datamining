// discord_app/modules/app_channels/native/AppChannelIcon.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import AppsIcon from "../../../design/components/Icon/native/redesign/generated/AppsIcon.tsx";
import ConjureProjectIcon from "../../conjure/projects/native/ConjureProjectIcon.tsx";
import useConjureProjectIcon from "../../conjure/projects/useConjureProjectIcon.tsx";
import ConjureAppSheetIconDefault from "../../conjure/app_hover_card/native/ConjureAppSheetIcon.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ StyleSheet: c3, View: closure_4 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5299);
let closure_7 = createStyles.createStyles((borderRadius) => {
  const obj = { border: null, badge: null };
  const obj2 = {};
  const merged = Object.assign(absoluteFillObject.absoluteFillObject);
  obj2.borderRadius = borderRadius;
  obj2.borderWidth = 1;
  obj2.borderColor = nativeDefault.colors.BORDER_SUBTLE;
  obj.border = obj2;
  const size = {
    position: "absolute",
    bottom: -nativeDefault.space.PX_8,
    end: -nativeDefault.space.PX_8,
    width: nativeDefault.space.PX_24,
    height: nativeDefault.space.PX_24,
    borderRadius: nativeDefault.radii.sm,
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
    alignItems: "center",
    justifyContent: "center",
  };
  obj.badge = size;
  return obj;
});
let size = fn(2);
const result = size.fileFinishedImporting("modules/app_channels/native/AppChannelIcon.tsx");

export default function AppChannelIcon(application) {
  let num = 40;
  if ("sheet" !== application.variant) {
    num = ConjureProjectIcon.PROJECT_TITLE_ICON_SIZE;
  }
  if ("sheet" === application.variant) {
    let radius = nativeDefault.radii.md;
  } else {
    radius = useConjureProjectIcon.conjureProjectIconMetrics(num).radius;
  }
  const tmp8 = closure_7(radius);
  const children = [
    hasOwnProperty(ConjureAppSheetIconDefault, { application: application.application, size: num, radius }),
    hasOwnProperty(React4, { style: tmp8.border }),
  ];
  let tmp11Result = null;
  if ("sheet" === application.variant) {
    const obj3 = {
      style: tmp8.badge,
      children: hasOwnProperty(AppsIcon.AppsIcon, { size: "xs", color: "icon-default" }),
    };
    tmp11Result = hasOwnProperty(React4, obj3);
  }
  children[2] = tmp11Result;
  return timestampProducer(React4, {
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children,
  });
}
