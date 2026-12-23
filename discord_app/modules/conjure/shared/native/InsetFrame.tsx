// discord_app/modules/conjure/shared/native/InsetFrame.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const View = fn(17).View;
const jsx = fn(21).jsx;
const createStyles = fn(5396);
const obj3 = { pane: { flex: 1 }, shadow: null, card: null };
let obj = { flex: 1, paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4 };
const merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj3.shadow = {
  flex: 1,
  borderRadius: nativeDefault.radii.xl,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
};
const obj4 = {
  flex: 1,
  borderRadius: nativeDefault.radii.xl,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
};
obj3.card = { flex: 1, borderRadius: nativeDefault.radii.xl - 1, overflow: "hidden" };
let closure_2 = createStyles.createStyles(obj3);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/shared/native/InsetFrame.tsx");

export const insetFrameStage = obj;
export function InsetFrameCard(bare) {
  let flag = bare.bare;
  if (flag === undefined) {
    flag = false;
  }
  const tmp = closure_2();
  const obj = {
    style: flag ? tmp.pane : tmp.shadow,
    children: <View style={flag ? tmp.pane : tmp.card}>{bare.children}</View>,
  };
  return (
    <View style={flag ? tmp.pane : tmp.shadow}>
      <View style={flag ? tmp.pane : tmp.card}>{bare.children}</View>
    </View>
  );
}
