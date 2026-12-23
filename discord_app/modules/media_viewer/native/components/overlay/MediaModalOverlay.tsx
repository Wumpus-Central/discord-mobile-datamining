// === Module 15174: MediaModalOverlay ===

// Module 15174 (MediaModalOverlay)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import _modDef1662 from "module_1662" /* 1662 */;
import VisualEffectViewDefault from "VisualEffectView" /* 5911 */;
import common_SafeAreaView from "common/SafeAreaView" /* 7790 */;
import useMediaViewerSources from "useMediaViewerSources" /* 9104 */;
import useVideoControls from "useVideoControls" /* 9106 */;
import MediaPlayerMuteManager from "MediaPlayerMuteManager" /* 9107 */;
import MediaSourceUtil from "MediaSourceUtil" /* 9109 */;
import useMediaViewerSyncer from "useMediaViewerSyncer" /* 9134 */;
import useMediaModalFooterAction from "useMediaModalFooterAction" /* 10089 */;
import TouchableHitBoxDefault from "TouchableHitBox" /* 13039 */;
import useOverlayLayoutDriver from "useOverlayLayoutDriver" /* 15178 */;
import MediaViewerThumbnailsDefault from "MediaViewerThumbnails" /* 15179 */;
import MediaModalOverlayHeader from "MediaModalOverlayHeader" /* 15181 */;
import MediaModalOverlayAltTextDefault from "MediaModalOverlayAltText" /* 15185 */;
import MediaModalOverlayFooterAction from "MediaModalOverlayFooterAction" /* 15186 */;
import MediaModalOverlayFooter from "MediaModalOverlayFooter" /* 15187 */;
import _slicedToArray from "module_32" /* 32 */;
import noop from "module_19" /* 19 */;

require = fn;
function OverlayMuteButton(isMuted) {
  isMuted = isMuted.isMuted;
  const tmp = closure_10();
  const intl = util.intl;
  const string = intl.string;
  const t = util.t;
  if (isMuted) {
    let stringResult = string(t.YqAjXy);
  } else {
    stringResult = string(t.w4m945);
  }
  const tmp5 = TouchableHitBoxDefault;
  const rect = { left: true, right: true, children: metroImportDefault(tmp5, { accessibilityRole: "button", accessibilityLabel: stringResult, source: importDefault(isMuted ? 15175 : 14917), color: nativeDefault.unsafe_rawColors.WHITE, onPress: isMuted.onToggleMute, style: tmp.overlayButton, iconStyle: tmp.overlayButtonIcon }) };
  return metroImportDefault(common_SafeAreaView.SafeAreaPaddingView, rect);
}
function OverlayObscureToggleButton(arg0) {
  ({ spoilerActive, onToggleObscure } = arg0);
  const obj = { accessibilityRole: "button", accessibilityLabel: null, source: null, color: null, onPress: null, style: null, iconStyle: null };
  const tmp = closure_10();
  const intl = util.intl;
  obj.accessibilityLabel = intl.string(util.t.UIsxUw);
  const rect = { left: true, right: true, children: null };
  obj.source = importDefault(spoilerActive ? 15176 : 15177);
  obj.color = nativeDefault.unsafe_rawColors.WHITE;
  obj.onPress = onToggleObscure;
  ({ overlayButton: obj.style, overlayButtonIcon: obj.iconStyle } = tmp);
  rect.children = metroImportDefault(TouchableHitBoxDefault, obj);
  return metroImportDefault(common_SafeAreaView.SafeAreaPaddingView, rect);
}
function MediaModalOverlay(getVideoControls) {
  ({ source, index } = getVideoControls);
  const videoControls = getVideoControls.getVideoControls(index, source);
  const tmp2 = videoControls(9106)(index, source, videoControls);
  items = [index];
  const items1 = [videoControls];
  const callback = noop.useCallback(() => useMediaViewerSources.toggleSpoiler(index), items);
  const effect = noop.useEffect(() => {
    const result = useVideoControls.setVideoStateControls(videoControls);
  }, items1);
  const obj2 = {};
  const merged = Object.assign(getVideoControls);
  obj2.slider = tmp2;
  obj2.source = source;
  let flag = source.obscure;
  if (flag == null) {
    flag = false;
  }
  obj2.obscure = flag;
  obj2.spoilerActive = _slicedToArray(index(15180).useMediaItemSpoilerState(index), 1)[0];
  obj2.toggleObscure = callback;
  return closure_7(closure_13, obj2);
}
get_ActivityIndicator = fn(17);
const StyleSheet = get_ActivityIndicator.StyleSheet;
const View = get_ActivityIndicator.View;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8, Fragment: closure_9 } = jsxProd);
const createStyles = fn(5398);
let obj = { portraitFooterButtons: null, invisibleFooter: null, overlayIcons: null, overlayButtonIcon: null, overlayButton: null };
let obj3 = {};
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj3.top = undefined;
obj3.backgroundColor = "transparent";
obj.portraitFooterButtons = obj3;
obj.invisibleFooter = { paddingBottom: nativeDefault.space.PX_8 };
let rect = { position: "absolute", top: -40, right: 8, display: "flex", flexDirection: "row", gap: nativeDefault.space.PX_4 };
obj.overlayIcons = rect;
obj.overlayButtonIcon = { width: 20, height: 20 };
obj.overlayButton = { width: 32, height: 32, backgroundColor: "rgba(0, 0, 0, 0.7)", borderRadius: 16 };
let closure_10 = createStyles.createStyles(obj);
let closure_13 = noop.memo(function MediaModalOverlayMemo(arg0) {
  ({ slider, onClose, syncer, source, obscure } = arg0);
  ({ overlayEnabled, entranceAnimationDriver, disableDownload, disableMediaOverlayButton, disableMediaOverlayFooter, shareable, contextName, contextIcon, spoilerActive, toggleObscure } = arg0);
  const tmp = closure_10();
  const overlayLayoutDriver = useOverlayLayoutDriver.useOverlayLayoutDriver();
  const footerLayoutAnimation = useOverlayLayoutDriver.useFooterLayoutAnimation(overlayLayoutDriver);
  [tmp7, tmp8] = noop.useState(false);
  const tmp6 = _slicedToArray(noop.useState(false), 2);
  const mediaPlayerMutedStore = MediaPlayerMuteManager.useMediaPlayerMutedStore((isMuted) => isMuted.isMuted);
  const mediaModalFooterActionStore = useMediaModalFooterAction.useMediaModalFooterActionStore((footerAction) => footerAction.footerAction);
  const hasThumbnails = useMediaViewerSyncer.useHasThumbnails(syncer);
  if (null != slider) {
    const rect = { bottom: true, left: true, right: true, style: { paddingTop: 8 }, children: null };
    let isIOSResult = PlatformUtils.isIOS();
    if (isIOSResult) {
      const obj6 = { blurTheme: "dark", style: StyleSheet.absoluteFill };
      isIOSResult = metroImportDefault(VisualEffectViewDefault, obj6);
    }
    items = [isIOSResult, slider, ];
    let tmp18 = null;
    if (hasThumbnails) {
      const obj7 = { syncer };
      tmp18 = metroImportDefault(MediaViewerThumbnailsDefault, obj7);
    }
    items[2] = tmp18;
    rect.children = items;
    let tmp23Result5 = React5(common_SafeAreaView.SafeAreaPaddingView, rect);
    const tmp2Result = PlatformUtils;
  } else {
    tmp23Result5 = null;
  }
  const items1 = [metroImportDefault(MediaModalOverlayHeader.MediaModalOverlayHeader, { animationDriver: overlayLayoutDriver, disableDownload, disableMediaOverlayButton, source, shareable, contextName, contextIcon, onClose, channelId: source.channelId }), ];
  const obj9 = { style: null, children: null };
  const items2 = [tmp.portraitFooterButtons, footerLayoutAnimation];
  obj9.style = items2;
  let tmp23Result = !tmp7;
  if (!tmp7) {
    const obj10 = { description: source.description };
    tmp23Result = metroImportDefault(MediaModalOverlayAltTextDefault, obj10);
  }
  const items3 = [tmp23Result, , ];
  if (null != slider) {
    const obj11 = { style: tmp.overlayIcons, children: null };
    let tmp23Result3 = null != slider;
    if (tmp23Result3) {
      const obj12 = { isMuted: mediaPlayerMutedStore, onToggleMute: useVideoControls.toggleMuted };
      tmp23Result3 = metroImportDefault(OverlayMuteButton, obj12);
    }
    const items4 = [tmp23Result3, ];
    let tmp23Result4 = null;
    if (obscure) {
      const obj13 = { spoilerActive, onToggleObscure: toggleObscure };
      tmp23Result4 = metroImportDefault(OverlayObscureToggleButton, obj13);
    }
    items4[1] = tmp23Result4;
    obj11.children = items4;
    let tmp21Result = React5(View, obj11);
  } else {
    tmp21Result = null;
  }
  items3[1] = tmp21Result;
  if (null != mediaModalFooterActionStore) {
    const obj14 = { footerAction: mediaModalFooterActionStore, sliderElement: slider, syncer };
    tmp23Result5 = metroImportDefault(MediaModalOverlayFooterAction.MediaModalOverlayFooterAction, obj14);
  } else if (disableMediaOverlayFooter) {
    const obj15 = { bottom: true, style: tmp.invisibleFooter };
    tmp23Result5 = metroImportDefault(common_SafeAreaView.SafeAreaPaddingView, obj15);
  } else if (tmp2Result2.useMediaViewerDimensions().height >= 600) {
    const obj16 = { sliderElement: slider, syncer, guildId: null, channelId: null, messageId: null, onClose: null, onFullViewToggled: null, overlayEnabled: null, entranceAnimationDriver: null };
    ({ guildId: obj17.guildId, channelId: obj17.channelId, messageId: obj17.messageId } = source);
    obj16.onClose = onClose;
    obj16.onFullViewToggled = tmp8;
    obj16.overlayEnabled = overlayEnabled;
    obj16.entranceAnimationDriver = entranceAnimationDriver;
    tmp23Result5 = metroImportDefault(MediaModalOverlayFooter.MediaModalOverlayFooter, obj16);
  }
  const obj18 = { children: null };
  items3[2] = tmp23Result5;
  obj9.children = items3;
  items1[1] = React5(_modDef1662.View, obj9);
  obj18.children = items1;
  return React5(React6, obj18);
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/MediaModalOverlay.tsx");

export default function MediaModalOverlayGuard(onIndexChange) {
  onIndexChange = onIndexChange.onIndexChange;
  let tmp = null;
  const merged = Object.assign(onIndexChange, Object.assign({ onIndexChange: 0 }));
  const tmp3 = _slicedToArray(MediaSourceUtil.useSelectedMediaSource(merged.syncer), 2);
  const index = tmp3[0];
  items = [index, onIndexChange];
  const effect = noop.useEffect(() => {
    if (onIndexChange != null) {
      tmp(first);
    }
  }, items);
  if (null != tmp3[1]) {
    const obj2 = {};
    const merged1 = Object.assign(merged);
    obj2.source = tmp5;
    obj2.index = index;
    tmp = metroImportDefault(MediaModalOverlay, obj2);
  }
  return tmp;
};