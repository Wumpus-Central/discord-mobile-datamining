// discord_app/modules/share/native/SearchableDestinationListHeader.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import HeaderShared from "../../main_tabs_v2/native/shared_components/HeaderShared.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const createStyles = fn(5244);
let obj2 = {
  headerLeftContainer: { paddingLeft: nativeDefault.space.PX_16 },
  headerRightContainer: null,
  header: null,
};
const obj3 = { paddingLeft: nativeDefault.space.PX_16 };
obj2.headerRightContainer = { paddingRight: nativeDefault.space.PX_16 };
let obj4 = { paddingRight: nativeDefault.space.PX_16 };
obj2.header = {
  borderBottomWidth: 0,
  shadowColor: "transparent",
  backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND,
};
let closure_5 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/share/native/SearchableDestinationListHeader.tsx");

export default function SearchableDestinationListHeader(arg0) {
  ({ subtitle: require, subtitleColor: importDefault, headerStatusBarHeight, onClose, focusTitleOnMount } = arg0);
  ({ title, headerRight } = arg0);
  if (focusTitleOnMount === undefined) {
    focusTitleOnMount = false;
  }
  let ref;
  ref = ref.useRef(null);
  closure_129_0 = ref;
  closure_129_1 = focusTitleOnMount;
  const context = ref.useContext(require("Link").NavigationContext);
  closure_129_2 = context;
  const isScreenReaderEnabled = require("useIsScreenReaderEnabled").useIsScreenReaderEnabled();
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
              const result = subtitle(focusTitleOnMount[6]).setAccessibilityFocus(obj2);
              const obj = subtitle(focusTitleOnMount[6]);
            }
          });
        }
      }
    }
  }, items);
  const tmp7 = closure_5();
  const context1 = ref.useContext(require("Link").NavigationRouteContext);
  let obj = require("useIsScreenReaderEnabled");
  let isIOSResult = require("PlatformUtils").isIOS();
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
  const obj4 = {
    headerStyle: tmp7.header,
    title,
    headerTitle(children) {
      const obj = {
        title: children.children,
        titleRef: null,
        subtitle: null,
        subtitleColor: null,
        variant: "heading-md/semibold",
      };
      let tmp2;
      if (focusTitleOnMount) {
        tmp2 = ref;
      }
      obj.titleRef = tmp2;
      obj.subtitle = subtitle;
      obj.subtitleColor = subtitleColor;
      return jsx(HeaderShared.GenericHeaderTitle, {
        title: children.children,
        titleRef: null,
        subtitle: null,
        subtitleColor: null,
        variant: "heading-md/semibold",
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
    headerCloseButton = require("NavigatorHeader").getHeaderCloseButton(onClose);
    const tmp2Result = require("NavigatorHeader");
  }
  obj4.headerLeft = headerCloseButton;
  obj4.headerRight = headerRight;
  ({ headerLeftContainer: obj3.headerLeftContainerStyle, headerRightContainer: obj3.headerRightContainerStyle } = tmp7);
  if (headerStatusBarHeight == null) {
    let num = 0;
    if (!isIOSResult) {
      num = require("useSafeAreaInsets")().top;
    }
    headerStatusBarHeight = num + require("native").space.PX_8;
  }
  obj4.headerStatusBarHeight = headerStatusBarHeight;
  return jsx(require("../../../../_runtime/metro/06892__.js").Header, {
    headerStyle: tmp7.header,
    title,
    headerTitle(children) {
      const obj = {
        title: children.children,
        titleRef: null,
        subtitle: null,
        subtitleColor: null,
        variant: "heading-md/semibold",
      };
      let tmp2;
      if (focusTitleOnMount) {
        tmp2 = ref;
      }
      obj.titleRef = tmp2;
      obj.subtitle = subtitle;
      obj.subtitleColor = subtitleColor;
      return jsx(HeaderShared.GenericHeaderTitle, {
        title: children.children,
        titleRef: null,
        subtitle: null,
        subtitleColor: null,
        variant: "heading-md/semibold",
      });
    },
    headerTitleAlign: "center",
    headerLeft: null,
    headerRight: null,
    headerLeftContainerStyle: null,
    headerRightContainerStyle: null,
    headerStatusBarHeight: null,
  });
}
