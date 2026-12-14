// discord_app/modules/media_viewer/native/components/MediaViewerThumbnails.tsx
import util from "../../../../intl/index.native.tsx";
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import _modDef1659 from "../../../../../_runtime/metro/01659__.js";
import VisualEffectViewDefault from "../../../visual_effect_view/native/VisualEffectView.tsx";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import useMediaItemSpoilerState from "../useMediaItemSpoilerState.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
function ObscuredView(source) {
  source = source.source;
  [tmp4, tmp5] = useMediaItemSpoilerState.useMediaItemSpoilerState(source.index);
  useToken;
  let tmp10Result = null;
  if (tmp4) {
    if (source.spoiler) {
      const obj2 = { style: null, children: null };
      items = [absoluteFill.absoluteFill, tmp5];
      obj2.style = items;
      const tmp7Result = VisualEffectViewDefault;
      let str = "light";
      if (tmpResult.isAndroid()) {
        str = "dark";
      }
      const obj3 = { blurTheme: str, style: absoluteFill.absoluteFill, android_fallbackColor: tmp8 };
      obj2.children = React5(tmp7Result, obj3);
      tmp10Result = React5(_modDef1659.View, obj2);
      tmpResult = PlatformUtils;
    } else {
      tmp10Result = null;
    }
  }
  return tmp10Result;
}
get_ActivityIndicator = fn(17);
({ Pressable: hasOwnProperty, StyleSheet: closure_6 } = get_ActivityIndicator);
const Constants = fn(8947);
({ THUMBNAIL_WIDTH_MARGIN: metroImportDefault, THUMBNAIL_MARGIN, THUMBNAIL_HEIGHT } = Constants);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5244);
let closure_11 = createStyles.createStyles({
  containerPortrait: { height: 60 },
  thumbnailButtonPortrait: { overflow: "hidden", marginHorizontal: THUMBNAIL_MARGIN, borderRadius: 2 },
  thumbnailImagePortrait: { height: THUMBNAIL_HEIGHT, width: "100%" },
});
let closure_12 = noop.memo(function MediaThumbnail(source) {
  source = source.source;
  const index = source.index;
  const onSelect = source.onSelect;
  ({ numSources, selectedIndex, useThumbnailStyle } = source);
  const tmp = closure_11();
  if (Array.isArray(source)) {
    source = source[0];
  }
  items = [source];
  const memo = noop.useMemo(() => {
    let thumbnail = first.thumbnail;
    if (thumbnail == null) {
      thumbnail = first;
    }
    return { uri: thumbnail.uri };
  }, items);
  const items1 = [onSelect, index];
  const thumbnailStyle = useThumbnailStyle(source, index);
  const callback = noop.useCallback(() => onSelect(index), items1);
  const obj = { style: null, children: null };
  const items2 = [tmp.thumbnailButtonPortrait, thumbnailStyle];
  obj.style = items2;
  const obj2 = {
    needsOffscreenAlphaCompositing: true,
    renderToHardwareTextureAndroid: true,
    accessibilityRole: "imagebutton",
    accessibilityLabel: null,
    accessibilityHint: null,
    accessibilityState: null,
    onPress: null,
    children: null,
  };
  const intl = util.intl;
  obj2.accessibilityLabel = intl.string(util.t.lS0xTe);
  const intl2 = util.intl;
  obj2.accessibilityHint = intl2.formatToPlainString(util.t["9FoDB/"], { index: index + 1, total: numSources });
  obj2.accessibilityState = { selected: selectedIndex === index };
  obj2.onPress = callback;
  const items3 = [
    React5(FastImageDefault, { style: tmp.thumbnailImagePortrait, source: memo, enableAnimation: false }),
    React5(ObscuredView, { source, index }),
  ];
  obj2.children = items3;
  obj.children = React6(hasOwnProperty, obj2);
  return React5(_modDef1659.View, obj);
});
let closure_13 = {
  code: "(function MediaViewerThumbnailsTsx1(){let[scrollEnabled]=this.__closure;return{scrollEnabled:scrollEnabled.get()};})",
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/media_viewer/native/components/MediaViewerThumbnails.tsx");

export default function MediaViewerThumbnails(syncer) {
  syncer = syncer.syncer;
  const sources = syncer.sources;
  _require = sources;
  ({ onEndReached, onEndReachedThreshold } = syncer);
  const thumbnailsProps = syncer.useThumbnailsProps();
  const headerBufferSize = thumbnailsProps.headerBufferSize;
  const bufferStyle = thumbnailsProps.bufferStyle;
  const footerBufferSize = thumbnailsProps.footerBufferSize;
  const onSelect = thumbnailsProps.onSelect;
  const useThumbnailStyle = thumbnailsProps.useThumbnailStyle;
  items = [sources.length];
  ({ ref, scrollEnabled, onScroll, screenWidth } = thumbnailsProps);
  const memo = onSelect.useMemo(
    () => Array.from({ length: _undefined.length }, (arg0, arg1) => arg1 * closure_1_7),
    items,
  );
  const tmp = closure_11();
  const tmp4 = _require;
  const tmp5 = bufferStyle;
  const selectedIndex = footerBufferSize(require("MediaSourceUtil").useSelectedMediaSource(syncer), 1)[0];
  const items1 = [sources, selectedIndex, onSelect, useThumbnailStyle];
  const items2 = [sources.length];
  const callback = onSelect.useCallback(
    (arg0, index) =>
      React5(closure_12, {
        index,
        source: _undefined[index],
        numSources: _undefined.length,
        selectedIndex,
        onSelect,
        useThumbnailStyle,
      }),
    items1,
  );
  const memo1 = onSelect.useMemo(() => {
    items = [_undefined.length];
    return items;
  }, items2);
  const obj2 = require("MediaSourceUtil");
  const items3 = [closure_13, scrollEnabled];
  _require = undefined;
  [tmp9, tmp10] = items3;
  class MediaViewerThumbnailsTsx1 {
    constructor() {
      obj = { scrollEnabled: closure_0.get() };
      return obj;
    }
  }
  const items4 = [tmp10];
  MediaViewerThumbnailsTsx1.__closure = items4;
  MediaViewerThumbnailsTsx1.__workletHash = 12189184507540;
  MediaViewerThumbnailsTsx1.__initData = tmp9;
  const items5 = [headerBufferSize, bufferStyle];
  const animatedProps = require("../../../../../_runtime/metro/01659__.js").useAnimatedProps(MediaViewerThumbnailsTsx1);
  const items6 = [footerBufferSize, bufferStyle];
  const callback1 = obj.useCallback(() => {
    const obj = { style: null };
    items = [{ width: headerBufferSize }, bufferStyle];
    obj.style = items;
    return React5(_modDef1659.View, obj);
  }, items5);
  const callback2 = obj.useCallback(() => {
    const obj = { style: null };
    items = [{ width: footerBufferSize }, bufferStyle];
    obj.style = items;
    return React5(_modDef1659.View, obj);
  }, items6);
  return closure_8(tmp4(tmp5[15]).AnimatedFastList, {
    ref,
    style: tmp.containerPortrait,
    sections: memo1,
    stickyHeaderFooter: true,
    disableContentWrappers: true,
    automaticallyAdjustContentInsets: false,
    showsVerticalScrollIndicator: false,
    showsHorizontalScrollIndicator: false,
    initialScrollStart: memo[selectedIndex],
    itemSize,
    renderItem: callback,
    onScroll,
    horizontal: true,
    headerSize: headerBufferSize,
    footerSize: footerBufferSize,
    renderHeader: callback1,
    renderFooter: callback2,
    onEndReached,
    endReachedThreshold: onEndReachedThreshold,
    chunkBase: screenWidth,
    snapToOffsets: memo,
    animatedProps,
  });
}
