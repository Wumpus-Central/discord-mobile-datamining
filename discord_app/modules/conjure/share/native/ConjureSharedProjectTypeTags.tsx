// === Module 13758: ConjureSharedProjectTypeTags ===

// Module 13758 (ConjureSharedProjectTypeTags)
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5707 */;
import conjureSharedProjectSurfaces from "conjureSharedProjectSurfaces" /* 11774 */;
import noop from "module_19" /* 19 */;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
let obj = { app: fn(6773).AppsIcon, overlay: fn(13759).WindowTopIcon, profile_widget: fn(10574).UserCircleIcon, bot: fn(11989).RobotIcon, automod: fn(10761).ShieldIcon };
const createStyles = fn(5186);
let obj3 = { tags: { flexDirection: "row", flexShrink: 0, gap: nativeDefault.space.PX_4 }, tag: null };
const obj4 = { flexDirection: "row", flexShrink: 0, gap: nativeDefault.space.PX_4 };
obj3.tag = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4, paddingVertical: nativeDefault.space.PX_4 / 2, paddingHorizontal: nativeDefault.space.PX_6, borderRadius: nativeDefault.radii.sm - 2, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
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
          items = [React4(obj[item], { size: "xxs", color: nativeDefault.colors.TEXT_DEFAULT }), ];
          const obj3 = { variant: "body-xs/medium", color: "text-default", children: null };
          const obj2 = { size: "xxs", color: nativeDefault.colors.TEXT_DEFAULT };
          obj3.children = conjureSharedProjectSurfaces.conjureSharedProjectTypeLabel(item);
          items[1] = React4(Text_Text.Text, obj3);
          obj.children = items;
          return hasOwnProperty(View, obj, item);
        })
    };
    tmp2 = closure_4(View, obj);
  }
  return tmp2;
};