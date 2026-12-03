// discord_app/modules/game_profile/native/components/GameProfileMedia.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import openMediaModal from "../../../media_viewer/native/components/openMediaModal.tsx";
import useMediaViewerSources from "../../../media_viewer/native/useMediaViewerSources.tsx";
import GameProfileAnalyticUtils from "../../GameProfileAnalyticUtils.tsx";
import GameProfileMediaSources from "GameProfileMediaSources.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";

require = fn;
function Separator() {
  return React6(hasOwnProperty, { style: closure_16().separator });
}
function ListPadding() {
  return React6(hasOwnProperty, { style: closure_16().listPadding });
}
function keyExtractor(originalUrl, arg1) {
  return "" + originalUrl.originalUrl + "-" + arg1;
}
function getItemType(type) {
  if ("trailer" === type.type) {
    const _HermesInternal = HermesInternal;
    type = "trailer-" + type.originalUrl;
  } else {
    type = type.type;
  }
  return type;
}
get_ActivityIndicator = fn(17);
({ View: hasOwnProperty, Pressable: closure_6, StyleSheet } = get_ActivityIndicator);
const NOOP = fn(1082).NOOP;
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10, Fragment: closure_11 } = jsxProd);
const PX_12 = nativeDefault.space.PX_12;
const PX_16 = nativeDefault.space.PX_16;
let closure_14 = 2 * (fn(9341).MEDIA_ITEM_MAX_WIDTH + PX_12);
let closure_15 = { disabled: true };
const createStyles = fn(5154);
let obj = {
  container: { gap: nativeDefault.space.PX_12, marginHorizontal: -nativeDefault.space.PX_16 },
  list: { overflow: "visible" },
  separator: { width: PX_12 },
  listPadding: { width: PX_16 },
  mediaItem: null,
  mediaImage: null,
  portraitImage: null,
  imageBackdrop: null,
  mediaVideo: null,
  reducedMotionPoster: null,
  playIconWrapper: null,
};
let obj3 = { gap: nativeDefault.space.PX_12, marginHorizontal: -nativeDefault.space.PX_16 };
const merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj.mediaItem = {
  maxWidth: fn(9341).MEDIA_ITEM_MAX_WIDTH,
  maxHeight: fn(9341).MEDIA_ITEM_MAX_HEIGHT,
  borderRadius: nativeDefault.radii.lg,
  overflow: "hidden",
};
obj.mediaImage = { width: "100%", height: "100%", resizeMode: "cover" };
obj.portraitImage = { resizeMode: "contain" };
let obj5 = {};
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
let items = [{ scale: 1.2 }];
obj5.transform = items;
obj.imageBackdrop = obj5;
let size = { width: "100%", height: "100%", backgroundColor: nativeDefault.colors.BLACK };
obj.mediaVideo = size;
let obj6 = {};
const merged2 = Object.assign(StyleSheet.absoluteFillObject);
obj6.resizeMode = "cover";
obj.reducedMotionPoster = obj6;
let obj7 = {};
const merged3 = Object.assign(StyleSheet.absoluteFillObject);
obj7.alignItems = "center";
obj7.justifyContent = "center";
obj.playIconWrapper = obj7;
let closure_16 = createStyles.createStyles(obj);
let closure_21 = noop.memo(function ImageItem(index) {
  ({ url, recordDimensions } = index);
  index = index.index;
  const sources = index.sources;
  const trackAction = index.trackAction;
  const onScrollToIndex = index.onScrollToIndex;
  const setMediaModalOpen = index.setMediaModalOpen;
  ({ accessibilityLabel, width, height } = index);
  const tmp = closure_16();
  const ref = onScrollToIndex.useRef(null);
  let size = sources[index];
  let portraitImage = size.height > size.width;
  items = [size.uri, recordDimensions];
  const items1 = [sources, index, trackAction, onScrollToIndex, setMediaModalOpen];
  const callback = onScrollToIndex.useCallback((nativeEvent) => {
    nativeEvent = nativeEvent.nativeEvent;
    let source = nativeEvent;
    if ("source" in nativeEvent) {
      source = nativeEvent.source;
    }
    size = { width: source.width, height: source.height };
    recordDimensions(size.uri, size);
  }, items);
  const obj = {
    ref,
    style: null,
    onPress: onScrollToIndex.useCallback(() => {
      trackAction(GameProfileAnalyticUtils.GameProfileTrackActionActions.ClickImage);
      setMediaModalOpen(true);
      openMediaModal.openMediaModal({
        initialSources: sources,
        initialIndex: index,
        originViewOrOriginLayout: ref.current,
        analyticsSource: "game_profile",
        openAs: "action-sheet",
        disableMediaOverlayButton: true,
        shareable: false,
        onIndexChange(arg0) {
          return onScrollToIndex(arg0);
        },
        onClose() {
          return setMediaModalOpen(false);
        },
      });
    }, items1),
    accessibilityRole: "button",
    accessibilityLabel,
    children: null,
  };
  const items2 = [tmp.mediaItem, { width, height }];
  obj.style = items2;
  let tmp6 = portraitImage;
  if (portraitImage) {
    const obj2 = {
      source: null,
      style: null,
      resizeMode: "cover",
      blurRadius: 24,
      accessible: false,
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
    };
    const obj3 = { uri: url };
    obj2.source = obj3;
    obj2.style = tmp.imageBackdrop;
    tmp6 = closure_9(index(sources[11]), obj2);
  }
  const items3 = [tmp6];
  const obj4 = { source: { uri: url }, style: null, onLoad: null, accessible: false };
  const items4 = [tmp.mediaImage];
  if (portraitImage) {
    portraitImage = tmp.portraitImage;
  }
  items4[1] = portraitImage;
  obj4.style = items4;
  obj4.onLoad = callback;
  items3[1] = closure_9(index(sources[11]), obj4);
  obj.children = items3;
  return closure_10(ref, obj);
});
let closure_22 = noop.memo(function TrailerItem(sources) {
  ({ posterUrl, index } = sources);
  sources = sources.sources;
  const trackAction = sources.trackAction;
  const onScrollToIndex = sources.onScrollToIndex;
  const setMediaModalOpen = sources.setMediaModalOpen;
  ({ url, active, reducedMotion, width, height } = sources);
  const tmp = closure_16();
  setMediaModalOpen.useRef(null);
  const ref = setMediaModalOpen.useRef(0);
  const callback = setMediaModalOpen.useCallback((current) => {
    closure_6.current = current;
  }, []);
  const ref1 = setMediaModalOpen.useRef(index(trackAction[12]).createVideoControls(NOOP));
  const current = ref1.current;
  const subscribe = current.useSubscribe(callback, NOOP, NOOP);
  items = [trackAction, sources, index, onScrollToIndex, setMediaModalOpen];
  const obj2 = {
    ref,
    style: null,
    onPress: setMediaModalOpen.useCallback(() => {
      trackAction(GameProfileAnalyticUtils.GameProfileTrackActionActions.ClickTrailer);
      setMediaModalOpen(true);
      openMediaModal.openMediaModal({
        initialSources: sources,
        initialIndex: index,
        initialIndexVideoStartTime: ref.current,
        originViewOrOriginLayout: ref.current,
        analyticsSource: "game_profile",
        openAs: "action-sheet",
        disableMediaOverlayButton: true,
        shareable: false,
        onIndexChange(arg0) {
          return onScrollToIndex(arg0);
        },
        onClose() {
          return setMediaModalOpen(false);
        },
      });
    }, items),
    accessibilityRole: "button",
    accessibilityLabel: null,
    children: null,
  };
  const items1 = [tmp.mediaItem, { width, height }];
  obj2.style = items1;
  const intl = index(trackAction[13]).intl;
  obj2.accessibilityLabel = intl.string(index(trackAction[13]).t.oRN0Og);
  if (reducedMotion) {
    const obj3 = { children: null };
    const obj4 = { source: null, style: null, accessibilityIgnoresInvertColors: true };
    const obj5 = { uri: posterUrl };
    obj4.source = obj5;
    obj4.style = tmp.reducedMotionPoster;
    const items2 = [closure_9(sources(tmp5[11]), obj4)];
    const obj6 = {
      style: tmp.playIconWrapper,
      pointerEvents: "none",
      children: closure_9(index(tmp5[14]).CirclePlayIcon, { size: "md", color: "white", secondaryColor: "black" }),
    };
    items2[1] = closure_9(ref, obj6);
    obj3.children = items2;
    let tmp8Result = closure_10(closure_11, obj3);
  } else {
    const obj7 = {
      style: tmp.mediaVideo,
      source: null,
      poster: null,
      posterResizeMode: "cover",
      paused: null,
      muted: true,
      resizeMode: "cover",
      pauseWhileAppInactive: true,
      controls: null,
    };
    const obj8 = { uri: url };
    obj7.source = obj8;
    obj7.poster = posterUrl;
    obj7.paused = !active;
    obj7.controls = ref1.current;
    tmp8Result = closure_9(index(tmp5[12]).VideoComponent, obj7);
  }
  obj2.children = tmp8Result;
  return closure_9(ref, obj2);
});
size = fn(2);
let result = size.fileFinishedImporting("modules/game_profile/native/components/GameProfileMedia.tsx");

export default function GameProfileMedia(game) {
  game = game.game;
  const trackAction = game.trackAction;
  let stateFromStores;
  noop = undefined;
  let first;
  let setMediaModalOpen;
  let ref1;
  let memo;
  let memo1;
  let dimensions;
  let recordDimensions;
  let memo2;
  let memo3;
  let memo4;
  let memo5;
  let callback1;
  let num2;
  const tmp = callback1();
  let obj = game(stateFromStores[15]);
  items = [ref1];
  stateFromStores = game(stateFromStores[16]).useStateFromStores(items, () => ref1.useReducedMotion);
  const tmp6 = trackAction(stateFromStores[17])();
  const width = tmp6.width;
  let num = 0;
  ({ ref, onLayout } = tmp6);
  if (undefined !== width) {
    num = width;
  }
  const tmp7 = num(noop.useState(0), 2);
  noop = tmp7[1];
  const tmp8 = num(noop.useState(false), 2);
  first = tmp8[0];
  setMediaModalOpen = tmp8[1];
  ref1 = noop.useRef(null);
  memo = noop.useMemo(() => game(stateFromStores[7]).getCarouselPreviewPixelSize(), []);
  const items1 = [game];
  memo1 = noop.useMemo(() => GameProfileMediaSources.buildMediaEntries(game), items1);
  const obj2 = game(stateFromStores[16]);
  const obj3 = noop;
  const tmp5 = trackAction;
  const gameProfileMediaDimensions = game(stateFromStores[18]).useGameProfileMediaDimensions(
    tmp2(tmp3[7]).MEDIA_VIEWER_ITEM_SIZE.width,
  );
  dimensions = gameProfileMediaDimensions.dimensions;
  recordDimensions = gameProfileMediaDimensions.recordDimensions;
  const items2 = [num];
  memo2 = noop.useMemo(
    () => Math.max(0, Math.min(GameProfileMediaSources.MEDIA_ITEM_MAX_WIDTH, num - PX_12 - 2 * PX_16)),
    items2,
  );
  const items3 = [memo2];
  memo3 = noop.useMemo(
    () =>
      Math.min(GameProfileMediaSources.MEDIA_ITEM_MAX_HEIGHT, memo2 / GameProfileMediaSources.MEDIA_ITEM_ASPECT_RATIO),
    items3,
  );
  const items4 = [memo1, memo, dimensions];
  memo4 = noop.useMemo(() => GameProfileMediaSources.buildMediaViewerSources(memo1, memo, dimensions), items4);
  const items5 = [memo4, first];
  const effect = noop.useEffect(() => {
    if (first) {
      const result = useMediaViewerSources.updateMediaViewerSources(memo4);
    }
  }, items5);
  const items6 = [memo1, num, memo2];
  memo5 = noop.useMemo(
    () =>
      memo1.map((item, index) => Math.max(0, index * (closure_1_12 + memo2) - (num - closure_1_12 - 2 * memo3) / 2)),
    items6,
  );
  const items7 = [memo5];
  const items8 = [memo5];
  const callback = noop.useCallback((nativeEvent) => {
    if (0 !== memo5.length) {
      const x = nativeEvent.nativeEvent.contentOffset.x;
      const _Math2 = Math;
      num = 1;
      let absolute = Math.abs(memo5[0] - x);
      num2 = 0;
      let num3 = 0;
      if (1 < memo5.length) {
        do {
          let _Math = Math;
          let absolute1 = Math.abs(memo5[num] - x);
          let tmp3 = absolute;
          let tmp4 = num2;
          if (absolute1 < absolute) {
            tmp3 = absolute1;
            tmp4 = num;
          }
          num = num + 1;
          absolute = tmp3;
          num2 = tmp4;
          num3 = tmp4;
        } while (num < memo5.length);
      }
      closure_4(num3);
    }
  }, items7);
  callback1 = noop.useCallback((arg0) => {
    if (null != memo5[arg0]) {
      const current = ref1.current;
      if (current != null) {
        const obj = { offset: tmp, animated: false };
        current.scrollToOffset(obj);
      }
    }
    closure_4(arg0);
  }, items8);
  num2 = -1;
  if (!obj.useObscuredSurface().obscured) {
    num2 = -1;
    if (!first) {
      num2 = -1;
      if (!stateFromStores) {
        num2 = tmp7[0];
      }
    }
  }
  const items9 = [num2, memo4, trackAction, memo2, memo3, callback1, stateFromStores, recordDimensions];
  let name;
  if (game != null) {
    name = game.name;
  }
  items9[8] = name;
  const items10 = [num2, memo2, memo3, memo4, stateFromStores];
  const callback2 = obj3.useCallback((arg0) => {
    ({ item, index } = arg0);
    if ("trailer" === item.type) {
      const size = {
        url: null,
        posterUrl: null,
        active: null,
        reducedMotion: null,
        index: null,
        sources: null,
        trackAction: null,
        width: null,
        height: null,
        onScrollToIndex: null,
        setMediaModalOpen: null,
      };
      ({ originalUrl: obj2.url, previewUrl: obj2.posterUrl } = item);
      size.active = index === num2;
      size.reducedMotion = stateFromStores;
      size.index = index;
      size.sources = memo4;
      size.trackAction = trackAction;
      size.width = memo2;
      size.height = memo3;
      size.onScrollToIndex = callback1;
      size.setMediaModalOpen = setMediaModalOpen;
      let tmp20Result = React6(closure_22, size);
    } else {
      const size1 = {
        url: item.previewUrl,
        accessibilityLabel: null,
        recordDimensions: null,
        index: null,
        sources: null,
        trackAction: null,
        width: null,
        height: null,
        onScrollToIndex: null,
        setMediaModalOpen: null,
      };
      const intl = util.intl;
      let name;
      if (game != null) {
        name = game.name;
      }
      const obj = { game: name };
      size1.accessibilityLabel = intl.formatToPlainString(util.t.COYYrn, obj);
      size1.recordDimensions = recordDimensions;
      size1.index = index;
      size1.sources = memo4;
      size1.trackAction = trackAction;
      size1.width = memo2;
      size1.height = memo3;
      size1.onScrollToIndex = callback1;
      size1.setMediaModalOpen = setMediaModalOpen;
      tmp20Result = React6(closure_21, size1);
    }
    return tmp20Result;
  }, items9);
  let tmp31Result2 = null;
  if (0 !== memo1.length) {
    const obj4 = { style: tmp.container, ref, onLayout, children: null };
    let tmp31Result = memo2 > 0;
    if (tmp31Result) {
      const obj5 = {
        ref: ref1,
        horizontal: true,
        renderScrollComponent: tmp5(tmp3[21]),
        style: tmp.list,
        overrideProps: null,
        data: null,
        extraData: null,
        renderItem: null,
        keyExtractor: null,
        getItemType: null,
        drawDistance: null,
        showsHorizontalScrollIndicator: false,
        ItemSeparatorComponent: null,
        ListHeaderComponent: null,
        ListFooterComponent: null,
        decelerationRate: "fast",
        snapToOffsets: null,
        snapToStart: false,
        snapToEnd: false,
        onMomentumScrollEnd: null,
        maintainVisibleContentPosition: null,
      };
      const obj6 = { style: tmp.list };
      obj5.overrideProps = obj6;
      obj5.data = memo1;
      obj5.extraData = tmp22;
      obj5.renderItem = callback2;
      obj5.keyExtractor = keyExtractor;
      obj5.getItemType = getItemType;
      obj5.drawDistance = memo4;
      obj5.ItemSeparatorComponent = num2;
      obj5.ListHeaderComponent = ListPadding;
      obj5.ListFooterComponent = ListPadding;
      obj5.snapToOffsets = memo5;
      obj5.onMomentumScrollEnd = callback;
      obj5.maintainVisibleContentPosition = memo5;
      tmp31Result = tmp31(tmp2(tmp3[20]).FlashList, obj5);
    }
    obj4.children = tmp31Result;
    tmp31Result2 = tmp31(first, obj4);
  }
  return tmp31Result2;
}
