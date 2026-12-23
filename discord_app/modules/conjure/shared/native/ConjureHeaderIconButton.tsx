// discord_app/modules/conjure/shared/native/ConjureHeaderIconButton.tsx
import Pressables from "../../../../design/void/Pressables/native/Pressables.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsx = fn(21).jsx;
const createStyles = fn(5396);
let closure_4 = createStyles.createStyles({
  button: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  icon: { width: 24, height: 24 },
});
const androidRippleConfig = { borderless: true, radius: 20 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/shared/native/ConjureHeaderIconButton.tsx");

export default function ConjureHeaderIconButton(arg0) {
  ({ IconComponent, onPress, accessibilityLabel } = arg0);
  const tmp = closure_4();
  const obj = {
    accessibilityRole: "button",
    accessibilityLabel,
    onPress,
    activeOpacity: 0.6,
    androidRippleConfig,
    style: tmp.button,
    children: (
      <View style={tmp.icon}>
        <IconComponent />
      </View>
    ),
  };
  return jsx(Pressables.PressableOpacity, {
    accessibilityRole: "button",
    accessibilityLabel,
    onPress,
    activeOpacity: 0.6,
    androidRippleConfig,
    style: tmp.button,
    children: (
      <View style={tmp.icon}>
        <IconComponent />
      </View>
    ),
  });
}
