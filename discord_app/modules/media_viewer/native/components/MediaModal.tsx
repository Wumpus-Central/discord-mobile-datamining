// discord_app/modules/media_viewer/native/components/MediaModal.tsx
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import asyncRequireImpl from "../../../../../_runtime/02128_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import HapticUtils from "../../../haptics/HapticUtils.native.tsx";
import haptics_HapticFeedbackTypesDefault from "../../../haptics/HapticFeedbackTypes.tsx";
import MediaSourceUtil from "../MediaSourceUtil.tsx";
import MediaModalPortal from "renderers/MediaModalPortal.tsx";
import MediaModalTiktok from "renderers/MediaModalTiktok.tsx";
import MediaModalWebVideoFile from "renderers/MediaModalWebVideoFile.tsx";
import common_Video from "../../../../components_native/common/Video.tsx";
import MediaModalOverlayDefault from "overlay/MediaModalOverlay.tsx";
import MediaModalYoutubeDefault from "renderers/MediaModalYoutube.tsx";
import MediaModalWebEmbedDefault from "renderers/MediaModalWebEmbed.tsx";
import MediaModalVideoDefault from "renderers/MediaModalVideo.tsx";
import MediaModalImageDefault from "renderers/MediaModalImage.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import AppFreezeStore from "../../../panels/morphable/AppFreezeStore.tsx";
import AppStateStore from "../../../../stores/native/AppStateStore.tsx";

const MediaModalPortalDefault = MediaModalPortal;
const MediaModalTiktokDefault = MediaModalTiktok;
const MediaModalWebVideoFileDefault = MediaModalWebVideoFile;

const useVideoControls = obj(9106);
require = fn;
get_ActivityIndicator = fn(17);
({ Modal: hasOwnProperty, StyleSheet: closure_6, View: metroImportDefault } = get_ActivityIndicator);
const AppStates = fn(1071).AppStates;
const jsx = fn(21).jsx;
let size = fn(2);
let result = size.fileFinishedImporting("modules/media_viewer/native/components/MediaModal.tsx");

export default function MediaModal(originLayout) {
  let num = originLayout.initialIndex;
  if (num === undefined) {
    num = 0;
  }
  const initialIndexVideoStartTime = originLayout.initialIndexVideoStartTime;
  let flag = originLayout.isRNModal;
  if (flag === undefined) {
    flag = false;
  }
  let num2 = originLayout.swipeVelocityThreshold;
  if (num2 === undefined) {
    num2 = 1000;
  }
  const onClose = originLayout.onClose;
  const onCloseCallback = originLayout.onCloseCallback;
  let flag2 = originLayout.shareable;
  if (flag2 === undefined) {
    flag2 = true;
  }
  const disableDownload = originLayout.disableDownload;
  const disableMediaOverlayButton = originLayout.disableMediaOverlayButton;
  const disableMediaOverlayFooter = originLayout.disableMediaOverlayFooter;
  const contextName = originLayout.contextName;
  const contextIcon = originLayout.contextIcon;
  const onIndexChange = originLayout.onIndexChange;
  ({ onStartReached, onEndReached, onEndReachedThreshold, thumbnailsPerMessage } = originLayout);
  let MediaViewerSourcesStore = num(onCloseCallback[6]).MediaViewerSourcesStore;
  const field = MediaViewerSourcesStore.useField("sources");
  const MediaViewerSourcesStore2 = num(onCloseCallback[6]).MediaViewerSourcesStore;
  const field1 = MediaViewerSourcesStore2.useField("firstIndex");
  const mediaViewerSyncer = num(onCloseCallback[7]).useMediaViewerSyncer({
    sources: field,
    firstIndex: field1,
    initialIndex: num,
    onStartReached,
    onEndReached,
    onEndReachedThreshold,
    thumbnailsPerMessage,
  });
  let obj = num(onCloseCallback[7]);
  const videoStateStore = num(onCloseCallback[8]).useVideoStateStore((paused) => paused.paused);
  items = [onCloseCallback, onClose];
  let callback = flag2.useCallback(() => {
    if (onClose != null) {
      tmp();
    }
    if (onCloseCallback != null) {
      tmp3();
    }
  }, items);
  const effect = flag2.useEffect(
    () => () => {
      const MediaViewerSourcesStore = num(onCloseCallback[6]).MediaViewerSourcesStore;
      MediaViewerSourcesStore.resetState();
    },
    [],
  );
  let obj2 = num(onCloseCallback[8]);
  const items1 = [contextIcon];
  const stateFromStores = num(onCloseCallback[9]).useStateFromStores(items1, () => contextIcon.getState());
  flag2.useRef(stateFromStores);
  flag2.useRef(videoStateStore);
  const id = flag2.useId();
  const items2 = [id];
  const effect1 = flag2.useEffect(() => {
    state = AppFreezeStore.getState();
    let freezeLock = state.requestFreezeLock({ lockEnabled: true, key: id });
    return () => {
      state = contextName.getState();
      const freezeLock = state.requestFreezeLock({ lockEnabled: false, key });
    };
  }, items2);
  const items3 = [stateFromStores, videoStateStore];
  const effect2 = flag2.useEffect(() => {
    let obj = require;
    if (obj2.isIOS()) {
      if (ref.current !== stateFromStores) {
        if (AppStates.BACKGROUND === stateFromStores) {
          ref2.current = videoStateStore;
          obj = useVideoControls;
          obj.setPausedState(true);
        } else if (AppStates.ACTIVE === stateFromStores) {
          if (!tmp5) {
            useVideoControls.setPausedState(false);
            const objResult = useVideoControls;
          }
          tmp5 = ref2.current || ref.current !== AppStates.BACKGROUND;
        }
        ref2.current = videoStateStore;
        ref.current = stateFromStores;
      }
    }
    obj2 = PlatformUtils;
  }, items3);
  flag2.useRef({});
  const callback1 = flag2.useCallback((arg0, portal) => {
    const videoSourceType = MediaSourceUtil.getVideoSourceType(portal);
    const combined = "" + portal + "_" + arg0;
    if (null != ref3.current[combined]) {
      return tmp6;
    } else {
      if (MediaSourceUtil.VideoSourceType.PORTAL === videoSourceType) {
        let portalControls = MediaModalPortal.createPortalControls(portal.portal);
        const tmpResult = MediaModalPortal;
      } else if (MediaSourceUtil.VideoSourceType.TIKTOK_IFRAME === videoSourceType) {
        portalControls = MediaModalTiktok.createTiktokVideoControls();
        const tmpResult4 = MediaModalTiktok;
      } else if (MediaSourceUtil.VideoSourceType.WEB_FILE_IFRAME === videoSourceType) {
        portalControls = MediaModalWebVideoFile.createWebFileVideoControls();
        const tmpResult5 = MediaModalWebVideoFile;
      } else {
        portalControls = common_Video.createVideoControls(useVideoControls.setPausedState);
        const tmpResult6 = common_Video;
      }
      tmp5.current[combined] = portalControls;
      return portalControls;
    }
  }, []);
  flag2.useRef({});
  const items4 = [callback1, num, initialIndexVideoStartTime];
  const callback2 = flag2.useCallback((arg0, arg1, oldOnLoad) => {
    closure_0 = oldOnLoad;
    if (arg0 === closure_0) {
      if (null != closure_1) {
        if (null != ref4.current[arg0]) {
          if (tmp4.oldOnLoad === oldOnLoad) {
            return tmp4.callback;
          }
        }
        function callback() {
          if (null != initialIndexVideoStartTime) {
            closure_1.seek(tmp);
            if (closure_0 != null) {
              tmp4();
            }
          }
        }
        closure_1 = callback1(arg0, arg1);
        const obj = { callback, oldOnLoad };
        ref4.current[arg0] = obj;
        return callback;
      }
    }
    return oldOnLoad;
  }, items4);
  const effect3 = flag2.useEffect(() => {
    const result = onClose(onCloseCallback[16]).clearCurrentFocusAndDismissKeyboard();
    const obj = onClose(onCloseCallback[16]);
    num(onCloseCallback[17]).unlockOrientation({ unlockAfterRotatingToPreviousLock: false });
    return () => num(onCloseCallback[17]).lockOrientationForiOS();
  }, []);
  const items5 = [disableDownload, flag2, mediaViewerSyncer];
  const items6 = [
    mediaViewerSyncer,
    callback1,
    flag2,
    disableDownload,
    disableMediaOverlayButton,
    disableMediaOverlayFooter,
    contextName,
    contextIcon,
    onIndexChange,
  ];
  const callback3 = flag2.useCallback(() => {
    if (flag2) {
      const selectedMediaSource = MediaSourceUtil.getSelectedMediaSource(mediaViewerSyncer);
      if (null != selectedMediaSource) {
        const result = HapticUtils.triggerHapticFeedback(haptics_HapticFeedbackTypesDefault.IMPACT_LIGHT);
        const tmp2Result = HapticUtils;
        const obj2 = { source: selectedMediaSource, disableDownload, shareable: tmp };
        ActionSheetActionCreatorsDefault.openLazy(
          asyncRequireImpl(9174, dependencyMap.paths),
          "MediaShareActionSheet",
          obj2,
        );
      }
    }
  }, items5);
  const callback4 = flag2.useCallback(
    (onClose, overlayEnabled, entranceAnimationDriver) =>
      jsx(MediaModalOverlayDefault, {
        entranceAnimationDriver,
        syncer: mediaViewerSyncer,
        getVideoControls: callback1,
        onClose,
        shareable: flag2,
        disableDownload,
        disableMediaOverlayButton,
        disableMediaOverlayFooter,
        contextName,
        contextIcon,
        overlayEnabled,
        onIndexChange,
      }),
    items6,
  );
  let obj3 = num(onCloseCallback[9]);
  const mediaPlayerMutedStore = num(onCloseCallback[24]).useMediaPlayerMutedStore((isMuted) => isMuted.isMuted);
  const items7 = [callback1, callback2, mediaPlayerMutedStore, videoStateStore];
  const callback5 = flag2.useCallback((hasSpoiler) => {
    ({ index, key, onError, onLoad, onLoadStart, onToggleOverlay, pointerEvents, source, style, visible } = hasSpoiler);
    hasSpoiler = !visible;
    if (visible) {
      hasSpoiler = hasSpoiler.hasSpoiler;
    }
    if (!hasSpoiler) {
      hasSpoiler = videoStateStore;
    }
    let tmp = mediaPlayerMutedStore;
    if (!mediaPlayerMutedStore) {
      tmp = true === source.isGIFV;
    }
    const videoSourceType = MediaSourceUtil.getVideoSourceType(source);
    if (videoSourceType === MediaSourceUtil.VideoSourceType.WEB_FILE_IFRAME) {
      if (null != source.videoURI) {
        const obj2 = { onError, onLoad, onLoadStart, onToggleOverlay, visible, style, source: null, controls: null };
        const size = { uri: null, width: null, height: null };
        ({ videoURI: obj11.uri, width: obj11.width, height: obj11.height } = source);
        obj2.source = size;
        obj2.controls = callback1(index, source);
        return jsx(
          MediaModalWebVideoFileDefault,
          { onError, onLoad, onLoadStart, onToggleOverlay, visible, style, source: null, controls: null },
          key,
        );
      }
    }
    if (null != source.portal) {
      if (!tmp2Result.isPortalExpired(source.portal)) {
        const obj3 = { onLoad, pointerEvents, portal: source.portal, paused: hasSpoiler, muted: tmp, style };
        return jsx(
          MediaModalPortalDefault,
          { onLoad, pointerEvents, portal: source.portal, paused: hasSpoiler, muted: tmp, style },
          key,
        );
      }
      tmp2Result = MediaModalPortal;
    }
    if (null != source.embedURI) {
      if (!source.isGIFV) {
        const embedProviderName = source.embedProviderName;
        if ("TikTok" === embedProviderName) {
          const obj4 = { onError, onLoad, onLoadStart, onToggleOverlay, visible, style, source: null, controls: null };
          const size1 = { uri: null, width: null, height: null };
          ({ embedURI: obj7.uri, width: obj7.width, height: obj7.height } = source);
          obj4.source = size1;
          obj4.controls = callback1(index, source);
          return jsx(
            MediaModalTiktokDefault,
            { onError, onLoad, onLoadStart, onToggleOverlay, visible, style, source: null, controls: null },
            key,
          );
        } else if ("YouTube" === embedProviderName) {
          const obj6 = { onError, onLoad, onLoadStart, onToggleOverlay, visible, style, source: null };
          const size2 = { uri: null, width: null, height: null };
          ({ embedURI: obj5.uri, width: obj5.width, height: obj5.height } = source);
          obj6.source = size2;
          return jsx(
            MediaModalYoutubeDefault,
            { onError, onLoad, onLoadStart, onToggleOverlay, visible, style, source: null },
            key,
          );
        } else if (null == source.videoURI) {
          const obj8 = {
            provider: source.embedProviderName,
            onError,
            onLoad,
            onLoadStart,
            onToggleOverlay,
            visible,
            style,
            source: null,
          };
          const size3 = { uri: null, width: null, height: null };
          ({ embedURI: obj13.uri, width: obj13.width, height: obj13.height } = source);
          obj8.source = size3;
          return jsx(
            MediaModalWebEmbedDefault,
            {
              provider: source.embedProviderName,
              onError,
              onLoad,
              onLoadStart,
              onToggleOverlay,
              visible,
              style,
              source: null,
            },
            key,
          );
        }
      }
    }
    if (null != source.videoURI) {
      const obj9 = {
        controls: callback1(index, source),
        index,
        muted: tmp,
        onError,
        onLoad: callback2(index, source, onLoad),
        onLoadingVisible: onLoadStart,
        paused: hasSpoiler,
        source,
        style,
      };
      const _HermesInternal2 = HermesInternal;
      let tmp18 = jsx(
        MediaModalVideoDefault,
        {
          controls: callback1(index, source),
          index,
          muted: tmp,
          onError,
          onLoad: callback2(index, source, onLoad),
          onLoadingVisible: onLoadStart,
          paused: hasSpoiler,
          source,
          style,
        },
        "" + key + ":" + source.videoURI,
      );
    } else {
      const obj10 = {
        fadeDuration: hasSpoiler.fadeDuration,
        index,
        onError,
        onLoad,
        onLoadingVisible: onLoadStart,
        pointerEvents,
        source,
        style,
      };
      const _HermesInternal = HermesInternal;
      tmp18 = jsx(
        MediaModalImageDefault,
        {
          fadeDuration: hasSpoiler.fadeDuration,
          index,
          onError,
          onLoad,
          onLoadingVisible: onLoadStart,
          pointerEvents,
          source,
          style,
        },
        "" + key + ":" + source.uri,
      );
    }
    return tmp18;
  }, items7);
  const tmp19 = mediaViewerSyncer(initialIndexVideoStartTime(onCloseCallback[29]), {
    originLayout: originLayout.originLayout,
    swipeVelocityThreshold: num2,
    onClose: callback,
    onLongPress: callback3,
    syncer: mediaViewerSyncer,
    renderMedia: callback5,
    renderOverlay: callback4,
  });
  let tmp18Result = tmp19;
  if (flag) {
    const obj5 = {
      transparent: true,
      animationType: "none",
      visible: true,
      onRequestClose: callback,
      statusBarTranslucent: true,
      children: null,
    };
    let obj6 = { style: disableMediaOverlayButton.absoluteFill, children: tmp19 };
    obj5.children = tmp18(disableMediaOverlayFooter, obj6);
    tmp18Result = tmp18(disableDownload, obj5);
  }
  return tmp18Result;
}
