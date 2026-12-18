// discord_app/design/components/Sheet/native/PromoSheet.native.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import LinearGradientDefault from "../../../../../_runtime/05882_LinearGradient.js";
import useMeasuredLayoutDefault from "../../../../modules/screen/native/useMeasuredLayout.tsx";
import _objectWithoutProperties from "../../../../../_runtime/metro/00109__objectWithoutProperties.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = fn;
let closure_3 = ["title", "description", "illustration", "graphic", "gradientColor", "actions", "children"];
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5327);
let closure_9 = createStyles.createStyles((paddingBottom, paddingBottom2) => {
  const obj = {
    content: { paddingHorizontal: 20, position: "relative" },
    contentWithFooter: { marginBottom: 0, paddingBottom },
    footer: {
      paddingHorizontal: nativeDefault.space.PX_20,
      paddingBottom: paddingBottom2,
      backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND,
    },
    footerFade: null,
    title: null,
    description: null,
    illustration: null,
    graphic: null,
  };
  const obj2 = { marginBottom: 0, paddingBottom };
  const obj3 = {
    paddingHorizontal: nativeDefault.space.PX_20,
    paddingBottom: paddingBottom2,
    backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND,
  };
  obj.footerFade = { height: nativeDefault.space.PX_24 };
  obj.title = { textAlign: "center" };
  obj.description = { textAlign: "center" };
  obj.illustration = { alignSelf: "stretch", alignItems: "center" };
  const obj4 = { height: nativeDefault.space.PX_24 };
  obj.graphic = { alignSelf: "center", maxWidth: nativeDefault.modules.mobile.PROMO_SHEET_GRAPHIC_MAX_WIDTH };
  return obj;
});
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Sheet/native/PromoSheet.native.tsx");

export function PromoSheet(actions) {
  ({ description, illustration, graphic, gradientColor } = actions);
  actions = actions.actions;
  ({ title, children } = actions);
  const tmp = _objectWithoutProperties(actions, closure_3);
  const token = gradientColor(5846).useToken(nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND);
  let obj = gradientColor(5846);
  const bottomSheetBottomInset = gradientColor(7748).useBottomSheetBottomInset();
  const tmp7 = useMeasuredLayoutDefault();
  let num = tmp7.height;
  ({ ref, onLayout } = tmp7);
  if (num == null) {
    num = 0;
  }
  const tmp8Result = closure_9(num, bottomSheetBottomInset);
  items = [gradientColor];
  const memo = noop.useMemo(
    () =>
      null != gradientColor
        ? function SheetBackground(arg0) {
            const obj = {};
            const merged = Object.assign(arg0);
            obj.children = closure_2_7(gradientColor(8144).ExpressiveGradient, {
              offsetBottom: 0.25,
              color,
              backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND,
            });
            return closure_2_7(View, obj);
          }
        : undefined,
    items,
  );
  const obj3 = {};
  let merged = Object.assign(tmp);
  obj3.startExpanded = true;
  if (null != actions) {
    const items1 = [,];
    ({ content: arr2[0], contentWithFooter: arr2[1] } = tmp8Result);
    let content = items1;
  } else {
    content = tmp8Result.content;
  }
  obj3.contentStyles = content;
  obj3.backgroundComponent = memo;
  let tmp14Result;
  if (null != actions) {
    const obj4 = { ref, pointerEvents: "box-none", onLayout, children: null };
    const tmp4Result = LinearGradientDefault;
    let str = gradientColor(1089).hex2rgb(token, 0);
    if (str == null) {
      str = "transparent";
    }
    const obj5 = { pointerEvents: "none", colors: null, start: null, end: null, style: null };
    const items2 = [str, token];
    obj5.colors = items2;
    obj5.start = { x: 0, y: 0 };
    obj5.end = { x: 0, y: 1 };
    obj5.style = tmp8Result.footerFade;
    const items3 = [closure_7(tmp4Result, obj5)];
    const obj6 = { style: tmp8Result.footer, children: null };
    const items4 = [actions, closure_7(gradientColor(7505).NavScrim, {})];
    obj6.children = items4;
    items3[1] = closure_8(View, obj6);
    obj4.children = items3;
    tmp14Result = closure_8(View, obj4);
    const tmp2Result = gradientColor(1089);
  }
  obj3.footer = tmp14Result;
  if (null != graphic) {
    const obj7 = {};
    const merged1 = Object.assign(graphic);
    obj7.style = tmp8Result.graphic;
    let tmp11Result = closure_7(gradientColor(10917).Graphic, obj7);
  } else {
    tmp11Result = null;
    if (null != illustration) {
      const obj8 = { style: tmp8Result.illustration, children: illustration };
      tmp11Result = closure_7(View, obj8);
    }
  }
  const items5 = [tmp11Result, ,];
  const items6 = [
    closure_7(gradientColor(5855).Heading, {
      variant: "heading-xl/semibold",
      color: "mobile-text-heading-primary",
      style: tmp8Result.title,
      children: title,
    }),
  ];
  let tmp11Result2 = null;
  if (null != description) {
    const obj10 = {
      variant: "heading-md/medium",
      color: "text-subtle",
      style: tmp8Result.description,
      children: description,
    };
    tmp11Result2 = closure_7(gradientColor(5855).Text, obj10);
  }
  const obj11 = { spacing: 24, children: null };
  items6[1] = tmp11Result2;
  items5[1] = closure_8(gradientColor(5854).Stack, { children: items6 });
  items5[2] = children;
  obj11.children = items5;
  obj3.children = closure_8(gradientColor(5854).Stack, obj11);
  return closure_7(gradientColor(7748).BottomSheet, obj3);
}
