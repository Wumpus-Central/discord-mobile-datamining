// discord_app/modules/conjure/share/native/ConjureSharedProjectTypeTags.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import conjureSharedProjectSurfaces from "../conjureSharedProjectSurfaces.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
let obj = {
  app: fn(6831).AppsIcon,
  overlay: fn(13911).WindowTopIcon,
  profile_widget: fn(10686).UserCircleIcon,
  bot: fn(12141).RobotIcon,
  automod: fn(10886).ShieldIcon,
};
const createStyles = fn(5244);
let obj3 = { tags: { flexDirection: "row", flexShrink: 0, gap: nativeDefault.space.PX_4 }, tag: null };
const obj4 = { flexDirection: "row", flexShrink: 0, gap: nativeDefault.space.PX_4 };
obj3.tag = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_4,
  paddingVertical: nativeDefault.space.PX_4 / 2,
  paddingHorizontal: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.sm - 2,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
let closure_7 = createStyles.createStyles(obj3);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/share/native/ConjureSharedProjectTypeTags.tsx");

export default function ConjureSharedProjectTypeTags(types) {
  types = types.types;
  const tmp = closure_7();
  const tag = tmp;
  let tmp2 = null;
  if (0 !== types.length) {
    obj = {
      style: tmp.tags,
      children: types.map((item) => {
        obj = { style: tag.tag, children: null };
        items = [React4(obj[item], { size: "xxs", color: nativeDefault.colors.TEXT_DEFAULT })];
        const obj3 = { variant: "body-xs/medium", color: "text-default", children: null };
        const obj2 = { size: "xxs", color: nativeDefault.colors.TEXT_DEFAULT };
        obj3.children = conjureSharedProjectSurfaces.conjureSharedProjectTypeLabel(item);
        items[1] = React4(Text_Text.Text, obj3);
        obj.children = items;
        return hasOwnProperty(View, obj, item);
      }),
    };
    tmp2 = closure_4(View, obj);
  }
  return tmp2;
}
