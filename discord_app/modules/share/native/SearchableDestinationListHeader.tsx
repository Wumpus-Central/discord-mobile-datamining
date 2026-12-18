// discord_app/modules/share/native/SearchableDestinationListHeader.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import HeaderShared from "../../main_tabs_v2/native/shared_components/HeaderShared.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
let c5 = "heading-md/semibold";
const PX_4 = nativeDefault.space.PX_4;
const createStyles = fn(5327);
let obj2 = {
  headerLeftContainer: { paddingLeft: nativeDefault.space.PX_16 },
  headerRightContainer: null,
  header: null,
};
let obj3 = { paddingLeft: nativeDefault.space.PX_16 };
obj2.headerRightContainer = { paddingRight: nativeDefault.space.PX_16 };
let obj4 = { paddingRight: nativeDefault.space.PX_16 };
obj2.header = {
  borderBottomWidth: 0,
  shadowColor: "transparent",
  backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND,
};
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/share/native/SearchableDestinationListHeader.tsx");

export default function SearchableDestinationListHeader(subtitle) {
  subtitle = subtitle.subtitle;
  ({ subtitleColor: importDefault, headerStatusBarHeight, onClose, focusTitleOnMount } = subtitle);
  ({ title, headerRight } = subtitle);
  if (focusTitleOnMount === undefined) {
    focusTitleOnMount = false;
  }
  let ref;
  let rounded;
  ref = ref.useRef(null);
  closure_129_0 = ref;
  closure_129_1 = focusTitleOnMount;
  const context = ref.useContext(subtitle(focusTitleOnMount[7]).NavigationContext);
  closure_129_2 = context;
  const isScreenReaderEnabled = subtitle(focusTitleOnMount[8]).useIsScreenReaderEnabled();
  closure_129_3 = isScreenReaderEnabled;
  closure_129_4 = ref.useRef(false);
  items = [focusTitleOnMount, context, isScreenReaderEnabled, ref];
  const effect = ref.useEffect(() => {
    if (subtitleColor) {
      if (ref) {
        if (null != focusTitleOnMount) {
          return focusTitleOnMount.addListener("transitionEnd", (data) => {
            let current = data.data.closing;
            if (!current) {
              current = ref2.current;
            }
            if (!current) {
              current = null == ref.current;
            }
            if (!current) {
              ref2.current = true;
              const obj2 = { ref, delay: 300 };
              const result = subtitle(focusTitleOnMount[9]).setAccessibilityFocus(obj2);
              const obj = subtitle(focusTitleOnMount[9]);
            }
          });
        }
      }
    }
  }, items);
  const tmp7 = closure_7();
  const header = tmp7;
  const context1 = ref.useContext(subtitle(focusTitleOnMount[7]).NavigationRouteContext);
  let obj = ref;
  let obj2 = subtitle(focusTitleOnMount[8]);
  let isIOSResult = subtitle(focusTitleOnMount[11]).isIOS();
  if (isIOSResult) {
    let presentation;
    if (context1 != null) {
      const params = context1.params;
      if (params != null) {
        presentation = params.presentation;
      }
    }
    isIOSResult = "modal" === presentation;
  }
  if (headerStatusBarHeight == null) {
    let num = 0;
    if (!isIOSResult) {
      num = require("useSafeAreaInsets")().top;
    }
    headerStatusBarHeight = num + require("native").space.PX_8;
  }
  const obj3 = subtitle(focusTitleOnMount[11]);
  const fontScale = subtitle(focusTitleOnMount[12]).useFontScale();
  const tmp2Result = subtitle(focusTitleOnMount[12]);
  const tmp2Result4 = subtitle(focusTitleOnMount[3]);
  let num2 = 0;
  const bound = Math.min(
    subtitle(focusTitleOnMount[3]).scaleTextLineHeight(rounded, fontScale),
    tmp2(tmp3[4]).TextStyleSheet[rounded].lineHeight * tmp2(tmp3[5]).GENERIC_HEADER_TITLE_MAX_FONT_SIZE_MULTIPLIER,
  );
  if (null != subtitle) {
    const GENERIC_HEADER_SUBTITLE_VARIANT = tmp2(tmp3[5]).GENERIC_HEADER_SUBTITLE_VARIANT;
    const _Math = Math;
    const tmp2Result5 = tmp2(tmp3[3]);
    num2 = Math.min(
      tmp2(tmp3[3]).scaleTextLineHeight(GENERIC_HEADER_SUBTITLE_VARIANT, fontScale),
      tmp2(tmp3[4]).TextStyleSheet[GENERIC_HEADER_SUBTITLE_VARIANT].lineHeight *
        tmp2(tmp3[5]).GENERIC_HEADER_TITLE_MAX_FONT_SIZE_MULTIPLIER,
    );
    const scaleTextLineHeightResult1 = tmp2(tmp3[3]).scaleTextLineHeight(GENERIC_HEADER_SUBTITLE_VARIANT, fontScale);
  }
  rounded = Math.ceil(headerStatusBarHeight + (bound + num2) + PX_4);
  const items1 = [tmp7.header, rounded];
  const memo = obj.useMemo(() => {
    items = [header.header, { minHeight: rounded }];
    return items;
  }, items1);
  const obj4 = {
    headerStyle: memo,
    title,
    headerTitle(children) {
      const obj = { title: children.children, titleRef: null, subtitle: null, subtitleColor: null, variant: null };
      let tmp2;
      if (focusTitleOnMount) {
        tmp2 = ref;
      }
      obj.titleRef = tmp2;
      obj.subtitle = subtitle;
      obj.subtitleColor = subtitleColor;
      obj.variant = variant;
      return jsx(HeaderShared.GenericHeaderTitle, {
        title: children.children,
        titleRef: null,
        subtitle: null,
        subtitleColor: null,
        variant: null,
      });
    },
    headerTitleAlign: "center",
    headerLeft: null,
    headerRight: null,
    headerLeftContainerStyle: null,
    headerRightContainerStyle: null,
    headerStatusBarHeight: null,
  };
  let headerCloseButton;
  if (null != onClose) {
    headerCloseButton = tmp2(tmp3[14]).getHeaderCloseButton(onClose);
    const tmp2Result6 = tmp2(tmp3[14]);
  }
  obj4.headerLeft = headerCloseButton;
  obj4.headerRight = headerRight;
  ({ headerLeftContainer: obj7.headerLeftContainerStyle, headerRightContainer: obj7.headerRightContainerStyle } = tmp7);
  obj4.headerStatusBarHeight = headerStatusBarHeight;
  return header(subtitle(focusTitleOnMount[13]).Header, obj4);
}
