// discord_app/modules/forums/native/posts/ForumPostMedia.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import MediaAnimationUtils from "../../../media/MediaAnimationUtils.tsx";
import utils_ImageUtils from "../../../../utils/native/ImageUtils.tsx";
import UserSettings from "../../../user_settings/UserSettings.tsx";
import VisualEffectViewDefault from "../../../visual_effect_view/native/VisualEffectView.tsx";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import SpoilerIconDefault from "../../../markup/native/SpoilerIcon.tsx";
import MessageAttachmentUtils from "../../../messages/MessageAttachmentUtils.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ThemeStore from "../../../user_settings/ThemeStore.tsx";

require = fn;
function ForumPostMediaAndroid(arg0) {
  ({ shouldSpoiler, androidStyle } = arg0);
  let num = 0;
  ({ blurTheme, source } = arg0);
  if (shouldSpoiler) {
    num = 10;
  }
  let flattenResult = timestampProducer.flatten(androidStyle);
  if (flattenResult == null) {
    flattenResult = {};
  }
  const obj = { style: androidStyle, children: null };
  ({ width, height } = flattenResult);
  const obj2 = { style: null, source, blurRadius: num, resizeMode: "cover" };
  items = [timestampProducer.absoluteFill, { width, height }];
  obj2.style = items;
  const items1 = [React6(FastImageDefault, obj2), React6(ForumPostMediaSpoiler, { shouldSpoiler, blurTheme })];
  obj.children = items1;
  return refs(hasOwnProperty, obj);
}
function ForumPostMediaIOS(arg0) {
  const obj = { children: null };
  ({ shouldSpoiler, blurTheme, source, iosStyle } = arg0);
  items = [
    React6(FastImageDefault, { style: iosStyle, source, resizeMode: "cover" }),
    React6(ForumPostMediaSpoiler, { shouldSpoiler, blurTheme }),
  ];
  obj.children = items;
  return refs(closure_1_11, obj);
}
class ForumPostMediaSpoiler {
  constructor(arg0) {
    ({ shouldSpoiler, blurTheme } = global);
    tmp = closure_14();
    tmp2 = null;
    if (shouldSpoiler) {
      tmp3 = jsxs;
      tmp4 = Fragment;
      obj = { children: null };
      tmp5 = jsx;
      tmp6 = closure_1;
      tmp7 = closure_2;
      obj1 = { blurTheme: null, style: null };
      obj1.blurTheme = blurTheme;
      tmp8 = StyleSheet;
      obj1.style = StyleSheet.absoluteFill;
      items = [,];
      items[0] = jsx(closure_1(closure_2[9]), obj1);
      tmp9 = View;
      obj5 = { style: null, children: null };
      obj5.style = tmp.spoilerIconContainer;
      size = { style: null, height: 30, width: 30 };
      size.style = tmp.spoilerIcon;
      obj5.children = jsx(closure_1(closure_2[10]), size);
      items[1] = jsx(View, obj5);
      obj.children = items;
      tmp2 = jsxs(Fragment, obj);
    }
    return tmp2;
  }
}
function ForumPostMedia(obscureReason) {
  _require = obscureReason;
  const tmp = closure_14();
  const ref = noop.useRef(null);
  const shouldAgeVerifyForReason = require("ExplicitMediaRedactionUtils").useShouldAgeVerifyForReason(
    obscureReason.obscureReason,
  );
  if (obscureReason.isMediaPost) {
    const obj2 = {};
    const merged = Object.assign(obscureReason);
    let tmp6Result = closure_9(ref(12316), obj2);
    let tmp12 = closure_9;
    const tmp19 = ref(12316);
  } else {
    if (tmp3Result.isAndroid()) {
      const obj3 = {};
      const merged1 = Object.assign(obscureReason);
      tmp6Result = closure_9(ForumPostMediaAndroid, obj3);
      tmp12 = closure_9;
    } else {
      const obj4 = {};
      const merged2 = Object.assign(obscureReason);
      tmp6Result = closure_9(ForumPostMediaIOS, obj4);
      tmp12 = closure_9;
    }
    tmp3Result = tmp3(1381);
  }
  if (null != obscureReason.obscureReason) {
    const AGE_VERIFICATION_OBSCURABLE_REASONS = tmp3(8594).AGE_VERIFICATION_OBSCURABLE_REASONS;
    if (AGE_VERIFICATION_OBSCURABLE_REASONS.has(obscureReason.obscureReason)) {
      if (shouldAgeVerifyForReason) {
        const obj5 = { style: null, ref: null, children: null };
        items = [tmp.mediaContainer, obscureReason.containerStyle];
        obj5.style = items;
        obj5.ref = ref;
        const obj6 = {
          androidRippleConfig: ANDROID_FOREGROUND_RIPPLE,
          activeOpacity: 0,
          onPress() {
            const obj = ref(7974);
            const result = obj.showAgeVerificationGetStartedModal({
              entryPoint: obscureReason(5843).AgeVerificationModalEntryPoint.FORUM_POST_MEDIA_PREVIEW,
            });
          },
          children: tmp6Result,
        };
        obj5.children = tmp12(tmp3(6808).PressableOpacity, obj6);
        let tmp12Result = tmp12(closure_5, obj5);
      }
      return tmp12Result;
    }
  }
  if (null != obscureReason.onPress) {
    const obj7 = { style: null, ref: null, children: null };
    const items1 = [tmp.mediaContainer, obscureReason.containerStyle];
    obj7.style = items1;
    obj7.ref = ref;
    const obj8 = {
      androidRippleConfig: ANDROID_FOREGROUND_RIPPLE,
      activeOpacity: 0.8,
      onPress() {
        const onPress = obscureReason.onPress;
        let onPressResult;
        if (onPress != null) {
          onPressResult = onPress(ref);
        }
        return onPressResult;
      },
      children: tmp6Result,
    };
    obj7.children = tmp12(tmp3(6808).PressableOpacity, obj8);
    tmp12Result = tmp12(closure_5, obj7);
  } else {
    const obj9 = { style: null, ref: null, children: null };
    const items2 = [tmp.mediaContainer, obscureReason.containerStyle];
    obj9.style = items2;
    obj9.ref = ref;
    obj9.children = tmp6Result;
    tmp12Result = tmp12(closure_5, obj9);
  }
  let obj = require("ExplicitMediaRedactionUtils");
}
get_ActivityIndicator = fn(17);
({ View: hasOwnProperty, StyleSheet: closure_6, PixelRatio } = get_ActivityIndicator);
const ANDROID_FOREGROUND_RIPPLE = fn(1192).ANDROID_FOREGROUND_RIPPLE;
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10, Fragment: closure_11 } = jsxProd);
let closure_12 = Math.min(PixelRatio.get(), 4);
let closure_13 = Math.min(PixelRatio.get(), 4);
const createStyles = fn(5186);
let obj2 = {
  mediaContainer: { position: "relative", overflow: "hidden" },
  thumbnailBorder: { borderRadius: nativeDefault.radii.sm },
  thumbnail: { height: 80, width: 80 },
  spoilerIconContainer: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, justifyContent: "center" },
  spoilerIcon: null,
  gridMediaContainer: null,
};
let obj3 = { borderRadius: nativeDefault.radii.sm };
obj2.spoilerIcon = { color: nativeDefault.unsafe_rawColors.PRIMARY_300, alignSelf: "center" };
obj2.gridMediaContainer = { borderRadius: 2, overflow: "hidden" };
const gesture = createStyles.createStyles(obj2);
let size = fn(2);
let result = size.fileFinishedImporting("modules/forums/native/posts/ForumPostMedia.tsx");

export { ForumPostMediaSpoiler };
export function useSharedMediaProps(arg0) {
  ({ channel, media } = arg0);
  [tmp4, tmp5] = MessageAttachmentUtils.useShouldObscure({ media, channel });
  const tmp3 = _slicedToArray(MessageAttachmentUtils.useShouldObscure({ media, channel }), 2);
  let str = "light";
  if (obj2.isThemeDark(ThemeStore.theme)) {
    str = "dark";
  }
  const GifAutoPlay = UserSettings.GifAutoPlay;
  const setting = GifAutoPlay.useSetting();
  const obj3 = { shouldObscure: tmp4, obscureReason: tmp5, blurTheme: str, format: null, gifAutoPlay: null };
  let tmp7 = "png";
  if (setting) {
    tmp7 = null;
  }
  obj3.format = tmp7;
  obj3.gifAutoPlay = setting;
  return obj3;
}
export function ForumPostMediaThumbnail(firstMessageId) {
  ({ channel, isLocalDeviceMedia } = firstMessageId);
  firstMessageId = firstMessageId.firstMessageId;
  const media = firstMessageId.media;
  let isEmbed = firstMessageId.isEmbed;
  noop = undefined;
  let setting;
  ({ embedLeftBorderColor, containerStyle } = firstMessageId);
  const tmp = closure_14();
  const onTapMedia = firstMessageId(media[21])({ threadId: channel.id }).onTapMedia;
  items = [firstMessageId, media, onTapMedia];
  const callback = noop.useCallback((containerRef) => {
    const obj = { messageId: firstMessageId, mediaItems: null, containerRef };
    items = [media];
    obj.mediaItems = items;
    onTapMedia(obj);
  }, items);
  let obj = { threadId: channel.id };
  const obj2 = noop;
  const obj3 = isLocalDeviceMedia(media[18]);
  const tmp2 = media;
  [flag, tmp6] = onTapMedia(isLocalDeviceMedia(media[18]).useShouldObscure({ media, channel }), 2);
  const tmp5 = onTapMedia(isLocalDeviceMedia(media[18]).useShouldObscure({ media, channel }), 2);
  let str = "light";
  if (obj4.isThemeDark(ThemeStore.theme)) {
    str = "dark";
  }
  const GifAutoPlay = isLocalDeviceMedia(tmp2[20]).GifAutoPlay;
  setting = GifAutoPlay.useSetting();
  let tmp8 = "png";
  if (setting) {
    tmp8 = null;
  }
  noop = tmp8;
  const items1 = [tmp8, setting, isLocalDeviceMedia, , , ,];
  ({ height: arr2[3], src: arr2[4], width: arr2[5], srcIsAnimated: arr2[6] } = media);
  let obj5 = {
    iosStyle: tmp.thumbnail,
    androidStyle: tmp.thumbnail,
    containerStyle: null,
    obscureReason: null,
    shouldSpoiler: null,
    blurTheme: null,
    source: null,
    onPress: null,
    isMediaPost: null,
  };
  const items2 = [tmp.thumbnailBorder, ,];
  const memo = obj2.useMemo(() => {
    if (isLocalDeviceMedia) {
      const obj5 = { uri: media.src };
      return obj5;
    } else {
      let result = setting;
      if (setting) {
        result = MediaAnimationUtils.needsAnimatedMediaProxyParam(media.src, media.srcIsAnimated);
      }
      const obj6 = {
        src: null,
        sourceWidth: null,
        sourceHeight: null,
        targetWidth: null,
        targetHeight: null,
        format: null,
        animated: null,
      };
      ({ src: obj3.src, width: obj3.sourceWidth, height: obj3.sourceHeight } = media);
      const _Math = Math;
      obj6.targetWidth = Math.ceil(80 * closure_12);
      const _Math2 = Math;
      obj6.targetHeight = Math.ceil(80 * closure_12);
      if (!result) {
        let str = c4;
      } else {
        MediaAnimationUtils;
        str = "webp";
      }
      const obj9 = { uri: null };
      obj6.format = str;
      obj6.animated = result;
      obj9.uri = utils_ImageUtils.getSrcWithWidthAndHeight(obj6);
      return obj9;
    }
  }, items1);
  if (isEmbed) {
    let obj6 = { borderLeftWidth: 2, borderLeftColor: embedLeftBorderColor };
    isEmbed = obj6;
  }
  items2[1] = isEmbed;
  items2[2] = containerStyle;
  obj5.containerStyle = items2;
  obj5.obscureReason = tmp6;
  obj5.shouldSpoiler = flag;
  obj5.blurTheme = str;
  obj5.source = memo;
  obj5.onPress = callback;
  obj5.isMediaPost = channel.isMediaPost();
  return closure_9(ForumPostMedia, obj5);
}
export function ForumPostGridMedia(targetWidth) {
  ({ channel, media } = targetWidth);
  targetWidth = targetWidth.targetWidth;
  const targetHeight = targetWidth.targetHeight;
  _slicedToArray = undefined;
  let setting;
  c5 = undefined;
  const tmp = closure_14();
  const tmp3 = targetHeight;
  let obj = media(targetHeight[18]);
  [flag, tmp5] = media(targetHeight[18]).useShouldObscure({ media, channel });
  const tmp4 = _slicedToArray(media(targetHeight[18]).useShouldObscure({ media, channel }), 2);
  let str = "light";
  if (obj2.isThemeDark(ThemeStore.theme)) {
    str = "dark";
  }
  const GifAutoPlay = media(tmp3[20]).GifAutoPlay;
  setting = GifAutoPlay.useSetting();
  let tmp7 = "png";
  if (setting) {
    tmp7 = null;
  }
  _slicedToArray = tmp7;
  const isMediaPostResult = channel.isMediaPost();
  c5 = isMediaPostResult;
  items = [, , , , , , , ,];
  ({ src: arr[0], width: arr[1], height: arr[2], srcIsAnimated: arr[3] } = media);
  items[4] = targetWidth;
  items[5] = targetHeight;
  items[6] = tmp7;
  items[7] = setting;
  items[8] = isMediaPostResult;
  const obj3 = {
    containerStyle: tmp.gridMediaContainer,
    iosStyle: { height: targetHeight, width: targetWidth },
    androidStyle: { height: targetHeight, width: targetWidth },
    shouldSpoiler: null,
    obscureReason: null,
    blurTheme: null,
    source: null,
    isPortrait: null,
    isMediaPost: null,
  };
  const memo = setting.useMemo(() => {
    if (c5) {
      const _Math3 = Math;
      const bound = Math.min(1, (targetWidth * closure_13) / media.width, (targetHeight * closure_13) / media.height);
      const obj5 = { uri: null };
      const obj6 = {
        src: null,
        sourceWidth: null,
        sourceHeight: null,
        targetWidth: null,
        targetHeight: null,
        format: null,
      };
      ({ src: obj8.src, width: obj8.sourceWidth, height: obj8.sourceHeight } = media);
      const _Math4 = Math;
      obj6.targetWidth = Math.ceil(media.width * bound);
      const _Math5 = Math;
      obj6.targetHeight = Math.ceil(media.height * bound);
      obj6.format = format;
      obj5.uri = utils_ImageUtils.getSrcWithWidthAndHeight(obj6);
      return obj5;
    } else {
      let result = setting;
      if (setting) {
        result = MediaAnimationUtils.needsAnimatedMediaProxyParam(media.src, media.srcIsAnimated);
      }
      const obj12 = {
        src: null,
        sourceWidth: null,
        sourceHeight: null,
        targetWidth: null,
        targetHeight: null,
        format: null,
        animated: null,
      };
      ({ src: obj3.src, width: obj3.sourceWidth, height: obj3.sourceHeight } = media);
      const _Math = Math;
      obj12.targetWidth = Math.ceil(targetWidth * closure_13);
      const _Math2 = Math;
      obj12.targetHeight = Math.ceil(targetHeight * closure_13);
      if (!result) {
        let str = format;
      } else {
        MediaAnimationUtils;
        str = "webp";
      }
      const obj13 = { uri: null };
      obj12.format = str;
      obj12.animated = result;
      obj13.uri = utils_ImageUtils.getSrcWithWidthAndHeight(obj12);
      return obj13;
    }
  }, items);
  obj3.shouldSpoiler = flag;
  obj3.obscureReason = tmp5;
  obj3.blurTheme = str;
  obj3.source = memo;
  obj3.isPortrait = media.height >= media.width;
  obj3.isMediaPost = isMediaPostResult;
  return closure_9(ForumPostMedia, obj3);
}
