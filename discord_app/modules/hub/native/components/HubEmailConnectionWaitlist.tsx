// discord_app/modules/hub/native/components/HubEmailConnectionWaitlist.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5244);
let obj2 = {
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  header: { marginBottom: 16 },
  title: {
    fontFamily: fn(1071).Fonts.PRIMARY_BOLD,
    color: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY,
    fontSize: 24,
    textAlign: "center",
    marginBottom: 8,
  },
  description: { textAlign: "center", marginBottom: 16 },
  redesignButton: { paddingHorizontal: 16, width: "100%" },
};
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/hub/native/components/HubEmailConnectionWaitlist.tsx");

export default function HubEmailConnectionWaitlist(arg0) {
  ({ school, onClose } = arg0);
  let isScreenReaderEnabled;
  let ref;
  const tmp = closure_7();
  let navigation = onClose(isScreenReaderEnabled[6]).useNavigation();
  let obj = onClose(isScreenReaderEnabled[6]);
  isScreenReaderEnabled = onClose(isScreenReaderEnabled[7]).useIsScreenReaderEnabled();
  ref = ref.useRef(null);
  let intl = onClose(isScreenReaderEnabled[8]).intl;
  const stringResult = intl.string(onClose(isScreenReaderEnabled[8]).t.OaloU5);
  const intl2 = onClose(isScreenReaderEnabled[8]).intl;
  items = [navigation, onClose];
  const combined =
    "" + stringResult + " " + intl2.formatToPlainString(onClose(isScreenReaderEnabled[8]).t.Rs7MXJ, { school });
  const layoutEffect = ref.useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft() {
        const obj = { text: null, onPress: null };
        const intl = onClose(isScreenReaderEnabled[8]).intl;
        obj.text = intl.string(onClose(isScreenReaderEnabled[8]).t.cpT0Cq);
        obj.onPress = onPress;
        return closure_2_5(onClose(isScreenReaderEnabled[9]).HeaderActionButton, obj);
      },
    });
  }, items);
  const items1 = [navigation, isScreenReaderEnabled];
  const effect = ref.useEffect(() => {
    if (timeout) {
      function scheduleFocus() {
        if (null == timeout) {
          const _setTimeout = setTimeout;
          timeout = setTimeout(() => closure_0(closure_2[10]).setAccessibilityFocus({ ref }), 300);
        }
      }
      navigation = navigation.addListener("transitionEnd", (data) => {
        if (!data.data.closing) {
          if (null == timeout) {
            const _setTimeout = setTimeout;
            timeout = setTimeout(() => closure_0(closure_2[10]).setAccessibilityFocus({ ref }), 300);
          }
        }
      });
      let _setTimeout = setTimeout;
      timeout = setTimeout(scheduleFocus, 500);
      return () => {
        closure_1();
        clearTimeout(closure_2);
        clearTimeout(closure_0);
      };
    }
  }, items1);
  const obj3 = { style: tmp.container, children: null };
  const obj4 = { source: null, style: null };
  const obj2 = onClose(isScreenReaderEnabled[7]);
  obj4.source = navigation(isScreenReaderEnabled[12]);
  obj4.style = tmp.header;
  const items2 = [closure_5(navigation(isScreenReaderEnabled[11]), obj4), ,];
  const obj5 = { ref, accessible: true, accessibilityLabel: combined, children: null };
  const items3 = [
    closure_5(onClose(isScreenReaderEnabled[13]).LegacyText, {
      style: tmp.title,
      accessible: false,
      children: stringResult,
    }),
  ];
  const obj7 = {
    style: tmp.description,
    variant: "body-sm/medium",
    color: "text-default",
    accessible: false,
    children: null,
  };
  const intl3 = onClose(isScreenReaderEnabled[8]).intl;
  obj7.children = intl3.format(onClose(isScreenReaderEnabled[8]).t.Rs7MXJ, { school });
  items3[1] = closure_5(onClose(isScreenReaderEnabled[14]).Text, obj7);
  obj5.children = items3;
  items2[1] = closure_6(View, obj5);
  const obj8 = { style: tmp.redesignButton, children: null };
  const obj9 = { size: "lg", text: null, onPress: null };
  const intl4 = onClose(isScreenReaderEnabled[8]).intl;
  obj9.text = intl4.string(onClose(isScreenReaderEnabled[8]).t.i4jeWR);
  obj9.onPress = onClose;
  obj8.children = closure_5(onClose(isScreenReaderEnabled[15]).Button, obj9);
  items2[2] = closure_5(View, obj8);
  obj3.children = items2;
  return closure_6(View, obj3);
}
