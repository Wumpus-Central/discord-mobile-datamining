// discord_app/modules/conjure/app_build_request/native/ConjureAppBuildProgressNotice.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef4443 from "../../intl/ConjureUntranslated.messages.js";
import conjureAppBuildProgress2 from "../conjureAppBuildProgress.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ ActivityIndicator: c3, View: closure_4 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5307);
let obj2 = {
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: nativeDefault.space.PX_8,
    paddingVertical: nativeDefault.space.PX_6,
    paddingLeft: nativeDefault.space.PX_12,
    paddingRight: nativeDefault.space.PX_4,
    borderRadius: nativeDefault.radii.sm,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  },
  label: { flex: 1 },
};
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/app_build_request/native/ConjureAppBuildProgressNotice.tsx");

export default function ConjureAppBuildProgressNotice(projectId) {
  projectId = projectId.projectId;
  const tmp = closure_7();
  const conjureAppBuildProgress = projectId(19407).useConjureAppBuildProgress(projectId);
  if (null == conjureAppBuildProgress) {
    return null;
  } else {
    const result = tmp2(19407).formatConjureAppBuildProgress(conjureAppBuildProgress);
    if ("publish_failed" === conjureAppBuildProgress.phase) {
      const obj2 = { type: "warning", role: "alert", message: result };
      let tmp6 = closure_5(tmp2(8169).InlineNotice, obj2);
    } else {
      const obj3 = { style: tmp.pill, accessibilityLiveRegion: "polite", children: null };
      items = [closure_5(closure_3, { size: "small" }), ,];
      const obj4 = { variant: "body-sm/medium", color: "text-default", style: tmp.label, children: result };
      items[1] = closure_5(tmp2(5826).Text, obj4);
      const obj5 = {
        variant: "tertiary",
        size: "sm",
        icon: closure_5(tmp2(7005).XSmallIcon, { size: "sm" }),
        accessibilityLabel: null,
        onPress: null,
      };
      const intl = tmp2(1113).intl;
      obj5.accessibilityLabel = intl.string(_modDef4443.KQUuAZ);
      obj5.onPress = function onPress() {
        return conjureAppBuildProgress2.dismissConjureAppBuildProgress(projectId);
      };
      items[2] = closure_5(tmp2(8172).IconButton, obj5);
      obj3.children = items;
      tmp6 = closure_6(closure_4, obj3);
    }
    return tmp6;
  }
  const obj = projectId(19407);
}
