// discord_app/modules/screen/native/StackOrSideBySide.tsx
import useWindowSizeClassifier from "useWindowSizeClassifier.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsx = fn(21).jsx;
const createStyles = fn(5315);
let closure_4 = createStyles.createStyles({ sideBySide: { flexDirection: "row" } });
const size = fn(2);
const result = size.fileFinishedImporting("modules/screen/native/StackOrSideBySide.tsx");

export default function StackOrSideBySide(arg0) {
  ({ style, children } = arg0);
  const tmp = closure_4();
  const windowHeightClassifier = useWindowSizeClassifier.useWindowHeightClassifier();
  const tmp3 = windowHeightClassifier === useWindowSizeClassifier.WindowHeightClassifier.COMPACT;
  const style1 = [style];
  let sideBySide = tmp3;
  if (tmp3) {
    sideBySide = tmp.sideBySide;
  }
  style1[1] = sideBySide;
  let str = "stacked";
  if (tmp3) {
    str = "side-by-side";
  }
  return (
    <View key={str} style={style1}>
      {children}
    </View>
  );
}
