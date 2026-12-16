// === Module 14878: MediaModalOverlayFooterAction ===

// Module 14878 (MediaModalOverlayFooterAction)
import nativeDefault from "native" /* 575 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import VisualEffectViewDefault from "VisualEffectView" /* 5817 */;
import components_Button_Button from "components/Button/Button" /* 5845 */;
import common_SafeAreaView from "common/SafeAreaView" /* 7695 */;
import useMediaViewerSyncer from "useMediaViewerSyncer" /* 9021 */;
import MediaViewerThumbnailsDefault from "MediaViewerThumbnails" /* 14871 */;
import noop from "module_19" /* 19 */;

require = fn;
get_ActivityIndicator = fn(17);
({ StyleSheet: c3, View: closure_4 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: hasOwnProperty, Fragment: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5310);
let obj2 = { container: { paddingTop: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_8 }, buttonContainer: null };
let obj3 = { paddingTop: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_8 };
obj2.buttonContainer = { paddingHorizontal: nativeDefault.space.PX_16 };
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/MediaModalOverlayFooterAction.tsx");

export function MediaModalOverlayFooterAction(arg0) {
  ({ footerAction, sliderElement, syncer } = arg0);
  const tmp = closure_8();
  const hasThumbnails = useMediaViewerSyncer.useHasThumbnails(syncer);
  const rect = { bottom: true, left: true, right: true, style: tmp.container, children: null };
  if (null != sliderElement) {
    let isIOSResult = PlatformUtils.isIOS();
    if (isIOSResult) {
      const obj2 = { blurTheme: "dark", style: absoluteFill.absoluteFill };
      isIOSResult = hasOwnProperty(VisualEffectViewDefault, obj2);
    }
    items = [isIOSResult, sliderElement, ];
    let tmp12 = null;
    if (hasThumbnails) {
      const obj3 = { syncer };
      tmp12 = hasOwnProperty(MediaViewerThumbnailsDefault, obj3);
    }
    const obj4 = { children: null };
    items[2] = tmp12;
    obj4.children = items;
    let tmp5Result = metroImportDefault(timestampProducer, obj4);
    const tmp2Result = PlatformUtils;
  } else {
    tmp5Result = null;
  }
  const items1 = [tmp5Result, ];
  const obj5 = { style: tmp.buttonContainer, children: hasOwnProperty(components_Button_Button.Button, { size: "lg", text: footerAction.text, onPress: footerAction.onPress }) };
  items1[1] = hasOwnProperty(React4, obj5);
  rect.children = items1;
  return metroImportDefault(common_SafeAreaView.SafeAreaPaddingView, rect);
}