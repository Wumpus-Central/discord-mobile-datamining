// discord_app/components_native/chat/ImageCarousel.tsx
import _modDef38 from "../../../_runtime/metro/00038__.js";
import nativeDefault from "../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../intl/index.native.tsx";
import native from "../../design/void/native.tsx";
import useWindowDimensions from "../../modules/screen/useWindowDimensions.native.tsx";
import _mod1662 from "../../../_runtime/metro/01662__.js";
import Text_Text from "../../design/components/Text/native/Text.tsx";
import spring_spring from "../../design/animation/reanimated/spring/spring.tsx";
import timing_timing from "../../design/animation/reanimated/timing/timing.tsx";
import Upload from "../../lib/uploader/Upload.tsx";
import UploadPlatform from "../../modules/media_uploads/UploadPlatform.tsx";
import Pressables from "../../design/void/Pressables/native/Pressables.tsx";
import EyeIcon from "../../design/components/Icon/native/redesign/generated/EyeIcon.tsx";
import _modDef7486 from "../../../_runtime/metro/07486__.js";
import PlayIcon from "../../design/components/Icon/native/redesign/generated/PlayIcon.tsx";
import UploadAttachmentActionCreatorsDefault from "../../actions/UploadAttachmentActionCreators.tsx";
import VisualEffectViewThemedDefault from "../../modules/visual_effect_view/native/VisualEffectViewThemed.tsx";
import AttachmentPreviewDefault from "../../modules/media/native/AttachmentPreview.tsx";
import showUploadPreviewActionSheetDefault from "../../modules/media_uploads/native/showUploadPreviewActionSheet.tsx";
import trackMediaDraftActionsOpened from "../../modules/media_uploads/trackMediaDraftActionsOpened.tsx";
import MediaKeyboardUtils from "../../modules/media_keyboard/native/MediaKeyboardUtils.tsx";
import _modDef11955 from "../../../_runtime/metro/11955__.js";
import noop from "../../../_runtime/metro/00019__.js";
import UploadAttachmentStore from "../../stores/UploadAttachmentStore.tsx";

require = fn;
function useTileEntranceAnimatedStyle(itemKey) {
  const sharedValue = _mod1662.useSharedValue(0);
  items = [sharedValue, itemKey];
  const effect = noop.useEffect(() => {
    const result = _undefined.set(1);
  }, items);
  const items1 = [closure_14, timing_timing.withTiming, sharedValue, native.STANDARD_EASING, spring_spring.withSpring];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp3, tmp4, tmp5, tmp6, tmp7] = items1;
  class ImageCarouselTsx1 {
    constructor() {
      obj = { opacity: null, transform: null };
      obj1 = { duration: 300, easing: closure_2 };
      obj.opacity = closure_0(closure_1.get(), obj1, "respect-motion-settings");
      obj4 = { scale: closure_3(closure_1.get(), { stiffness: 80, damping: 6, mass: 0.3 }, "respect-motion-settings") };
      items = [];
      items[0] = obj4;
      obj.transform = items;
      return obj;
    }
  }
  const items2 = [tmp4, tmp5, tmp6, tmp7];
  ImageCarouselTsx1.__closure = items2;
  ImageCarouselTsx1.__workletHash = 15302288183822;
  ImageCarouselTsx1.__initData = tmp3;
  return _mod1662.useAnimatedStyle(ImageCarouselTsx1);
}
function Tile(onEdit) {
  onEdit = onEdit.onEdit;
  const onRemove = onEdit.onRemove;
  const channelId = onEdit.channelId;
  let flag = onEdit.highlightThumbnails;
  if (flag === undefined) {
    flag = false;
  }
  let upload = onEdit.upload;
  items = [UploadAttachmentStore];
  const items1 = [channelId, onRemove, onEdit, upload];
  const stateFromStores = onEdit(channelId[12]).useStateFromStores(items, () => {
    upload = UploadAttachmentStore.getUpload(channelId, upload.id, DraftType.ChannelMessage);
    let flag;
    if (upload != null) {
      flag = upload.spoiler;
    }
    if (flag == null) {
      flag = false;
    }
    return flag;
  });
  const obj2 = { upload, spoiler: stateFromStores, highlightThumbnails: flag, onPress: null, onRemove: null };
  if (upload.isImage) {
    const callback = upload.useCallback(() => {
      const obj = {
        type: "channel",
        source: trackMediaDraftActionsOpened.MediaDraftActionsSource.DRAFT_ATTACHMENT,
        channelId,
        onRemove,
        onEdit(arg0) {
          return onEdit(id.id, arg0);
        },
        upload,
      };
      showUploadPreviewActionSheetDefault(obj);
    }, items1);
  }
  obj2.onPress = callback;
  obj2.onRemove = function onRemove() {
    return onRemove(upload.id);
  };
  return closure_11(UploadAttachmentTile, obj2);
}
class UploadAttachmentTile {
  constructor(arg0) {
    ({ upload, spoiler } = global);
    if (spoiler === undefined) {
      spoiler = upload.spoiler;
    }
    flag = global.highlightThumbnails;
    if (flag === undefined) {
      flag = false;
    }
    ({ onPress, onRemove } = global);
    tmp = closure_13();
    ({ description, item, isVideo, isThumbnail } = upload);
    tmp2 = closure_1;
    tmp3 = closure_2;
    tmp5 = closure_0;
    tmp4 = closure_1(closure_2[15]);
    tmp4Result = tmp4(
      item.platform === closure_0(closure_2[16]).UploadPlatform.REACT_NATIVE,
      "Upload must be a React Native upload item.",
    );
    tmp7 = jsxs;
    uri = item.id;
    tmp8 = ImageCarouselTile;
    if (uri == null) {
      uri = item.uri;
    }
    obj = {
      itemKey: uri,
      uri: item.uri,
      fileName: item.filename,
      isImage: upload.isImage,
      isVideo,
      isHighlighted: null,
      accessibilityLabel: null,
      accessibilityHint: null,
      removeAccessibilityLabel: null,
      onPress: null,
      onRemove: null,
      children: null,
    };
    if (flag) {
      flag2 = true;
      flag = true === isThumbnail;
    }
    obj.isHighlighted = flag;
    intl = tmp5(tmp3[17]).intl;
    str = item.filename;
    if (str == null) {
      str = "";
    }
    obj.accessibilityLabel = intl.formatToPlainString(tmp5(tmp3[17]).t.MJHFt9, { name: str });
    intl2 = tmp5(tmp3[17]).intl;
    obj.accessibilityHint = intl2.string(tmp5(tmp3[17]).t.QtJ1c5);
    intl3 = tmp5(tmp3[17]).intl;
    str2 = item.filename;
    if (str2 == null) {
      str2 = "";
    }
    obj.removeAccessibilityLabel = intl3.formatToPlainString(tmp5(tmp3[17]).t.FxKgb3, { name: str2 });
    obj.onPress = onPress;
    obj.onRemove = onRemove;
    tmp9 = null;
    if (isThumbnail) {
      tmp10 = jsx;
      tmp11 = View;
      obj1 = { style: null, children: null };
      obj1.style = tmp.footerRightContainer;
      obj9 = { source: null, size: null };
      obj9.source = tmp2(tmp3[18]);
      obj9.size = tmp5(tmp3[10]).Icon.Sizes.SMALL_14;
      obj1.children = jsx(tmp5(tmp3[10]).Icon, obj9);
      tmp9 = jsx(View, obj1);
    }
    items = [,];
    items[0] = tmp9;
    tmp12 = View;
    obj10 = { style: tmp.decorationsContainer, children: null };
    tmp13 = null;
    if (spoiler) {
      tmp14 = jsx;
      obj11 = { style: null };
      obj11.style = tmp.spoilerOverlay;
      tmp13 = jsx(tmp2(tmp3[19]), obj11);
    }
    items1 = [, ,];
    items1[0] = tmp13;
    tmp15 = null;
    if (null != description) {
      length = undefined;
      if (description != null) {
        length = description.length;
      }
      num = 0;
      tmp15 = null;
      if (length > 0) {
        tmp17 = jsx;
        obj12 = {
          variant: "body-xs/medium",
          color: "text-overlay-light",
          allowFontScaling: false,
          style: null,
          children: null,
        };
        obj12.style = tmp.altTagText;
        intl4 = tmp5(tmp3[17]).intl;
        obj12.children = intl4.string(tmp5(tmp3[17]).t.QEW81z);
        tmp15 = jsx(tmp5(tmp3[20]).Text, obj12);
      }
    }
    items2 = [,];
    items2[0] = tmp15;
    tmp18 = null;
    if (isVideo) {
      tmp19 = jsx;
      obj13 = { style: null, children: null };
      obj13.style = tmp.iconContainer;
      obj13.children = jsx(tmp5(tmp3[21]).PlayIcon, { size: "xxs", color: "white" });
      tmp18 = jsx(tmp12, obj13);
    }
    items2[1] = tmp18;
    items1[1] = tmp7(tmp12, { children: items2 });
    tmp20 = null;
    if (spoiler) {
      tmp21 = jsx;
      obj14 = { style: null, children: null };
      obj14.style = tmp.iconContainer;
      obj14.children = jsx(tmp5(tmp3[22]).EyeIcon, { size: "xxs", color: "white" });
      tmp20 = jsx(tmp12, obj14);
    }
    items1[2] = tmp20;
    obj10.children = items1;
    items[1] = tmp7(tmp12, obj10);
    obj.children = items;
    return tmp7(tmp8, obj);
  }
}
class ImageCarouselTile {
  constructor(arg0) {
    ({ isImage, isVideo, isHighlighted } = global);
    ({ itemKey, uri, fileName } = global);
    if (isHighlighted === undefined) {
      isHighlighted = false;
    }
    ({ onPress, onRemove } = global);
    ({ accessibilityLabel, accessibilityHint, removeAccessibilityLabel, children } = global);
    tmp = closure_13();
    tmp3 = null != onRemove;
    tmp4 = isImage;
    tmp2 = null != onPress;
    if (!isImage) {
      tmp4 = isVideo;
    }
    tmp5 = closure_10;
    if (isHighlighted) {
      num = 4;
      diff = tmp5 - 4;
      tmp6 = tmp5;
    } else {
      tmp6 = tmp5;
      diff = tmp5;
    }
    tmp8 = undefined;
    if (tmp4) {
      tmp8 = tmp6;
    }
    num2 = 192;
    items = [];
    items[0] = onRemove;
    callback = closure_3.useCallback((nativeEvent) => {
      if ("remove" === nativeEvent.nativeEvent.actionName) {
        if (onRemove != null) {
          tmp();
        }
      }
    }, items);
    tmp10 = useTileEntranceAnimatedStyle(itemKey);
    obj = { name: "remove", label: null };
    tmp11 = closure_0;
    tmp12 = closure_2;
    intl = closure_0(closure_2[17]).intl;
    obj.label = intl.string(closure_0(closure_2[17]).t.kFwAsa);
    items1 = [];
    items1[0] = obj;
    tmp13 = jsxs;
    tmp15 = jsx;
    tmp14 = View;
    obj1 = {
      accessibilityRole: "button",
      accessibilityLabel,
      accessibilityHint,
      accessibilityActions: null,
      onAccessibilityAction: null,
      disabled: null,
      accessibilityState: null,
      onPress: null,
      style: null,
      children: null,
    };
    tmp16 = undefined;
    if (tmp3) {
      tmp16 = items1;
    }
    obj1.accessibilityActions = tmp16;
    tmp17 = undefined;
    if (tmp3) {
      tmp17 = callback;
    }
    obj1.onAccessibilityAction = tmp17;
    tmp18 = !tmp2;
    obj1.disabled = tmp18;
    obj1.accessibilityState = { disabled: tmp18 };
    obj1.onPress = onPress;
    items2 = [,];
    items2[0] = tmp.pressableContainer;
    if (isHighlighted) {
      isHighlighted = tmp.highlightedTileContainer;
    }
    obj9 = { children: null };
    items2[1] = isHighlighted;
    obj1.style = items2;
    obj10 = { style: null, children: null };
    items3 = [, ,];
    items3[0] = tmp.tileContainer;
    items3[1] = { width: tmp8, height: diff };
    items3[2] = tmp10;
    obj10.style = items3;
    size = { uri, isImage, isVideo, width: tmp8, height: diff, maxFileWidth: num2, fileName, borderRadius: null };
    tmp19 = closure_1(tmp12[24]);
    size.borderRadius = closure_1(tmp12[7]).radii.md;
    items4 = [,];
    items4[0] = tmp15(tmp19, size);
    items4[1] = children;
    obj10.children = items4;
    obj1.children = tmp13(closure_1(tmp12[8]).View, obj10);
    items5 = [,];
    items5[0] = tmp15(closure_0(closure_2[23]).PressableOpacity, obj1);
    obj11 = {
      accessibilityRole: "button",
      accessibilityLabel: removeAccessibilityLabel,
      style: tmp.closeButton,
      onPress: onRemove,
      disabled: null,
      accessibilityState: null,
      hitSlop: { top: 4, bottom: 4, left: 4, right: 4 },
      children: null,
    };
    tmp20 = !tmp3;
    obj11.disabled = tmp20;
    obj11.accessibilityState = { disabled: tmp20 };
    obj12 = { style: null, children: null };
    items6 = [,];
    items6[0] = tmp.closeContainer;
    items6[1] = tmp10;
    obj12.style = items6;
    obj13 = {
      source: closure_1(tmp12[25]),
      size: tmp11(tmp12[10]).Icon.Sizes.MEDIUM,
      color: closure_1(tmp12[7]).unsafe_rawColors.PRIMARY_500,
      style: tmp.closeButtonIcon,
    };
    obj12.children = tmp15(tmp11(tmp12[10]).Icon, obj13);
    obj11.children = tmp15(closure_1(tmp12[8]).View, obj12);
    items5[1] = tmp15(tmp11(tmp12[23]).PressableOpacity, obj11);
    obj9.children = items5;
    return tmp13(tmp14, obj9);
  }
}
function CustomScrollView(scrollToEndOnAdd) {
  let flag = scrollToEndOnAdd.scrollToEndOnAdd;
  if (flag === undefined) {
    flag = true;
  }
  const merged = Object.assign(scrollToEndOnAdd, Object.assign({ scrollToEndOnAdd: 0 }));
  let ref;
  ref = ref.useRef(0);
  ref.useRef(0);
  ref = ref.useRef(null);
  items = [flag];
  const callback = ref.useCallback((current) => {
    let tmp3 = flag;
    if (flag) {
      tmp3 = current > ref.current;
    }
    if (!tmp3) {
      tmp3 = tmp2;
    }
    if (tmp3) {
      current = ref.current;
      if (current != null) {
        current.scrollToEnd();
      }
    }
    ref.current = current;
    tmp2 = ref2.current + useWindowDimensions.getWindowDimensions().width > current;
  }, items);
  let obj = {};
  const callback1 = ref.useCallback((nativeEvent) => {
    closure_2.current = nativeEvent.nativeEvent.contentOffset.x;
  }, []);
  const merged1 = Object.assign(merged);
  obj.ref = ref;
  obj.onContentSizeChange = callback;
  obj.onScroll = callback1;
  obj.scrollEventThrottle = 16;
  obj.contentContainerStyle = closure_13().scrollview;
  return closure_11(closure_5, obj);
}
class ImageCarouselRow {
  constructor(arg0) {
    ({ visible, scrollToEndOnAdd } = global);
    if (scrollToEndOnAdd === undefined) {
      scrollToEndOnAdd = true;
    }
    ({ style, children } = global);
    tmp = jsx;
    items = [, ,];
    items[0] = closure_13().container;
    num = 0;
    tmp2 = View;
    if (visible) {
      tmp3 = closure_10;
      tmp4 = closure_9;
      num = closure_10 + closure_9;
    }
    obj = { height: num, marginTop: null, marginBottom: null };
    num2 = 0;
    if (visible) {
      tmp5 = closure_9;
      tmp6 = closure_8;
      num3 = -1;
      num2 = -1 * (closure_9 - closure_8);
    }
    obj.marginTop = num2;
    num4 = 0;
    if (visible) {
      tmp7 = closure_8;
      num5 = 2;
      num4 = 2 * closure_8;
    }
    obj1 = { style: items, children: null };
    obj.marginBottom = num4;
    items[1] = obj;
    items[2] = style;
    obj4 = {
      scrollToEndOnAdd,
      horizontal: true,
      keyboardShouldPersistTaps: "always",
      showsHorizontalScrollIndicator: false,
      accessibilityRole: "list",
      accessibilityLabel: null,
      children: null,
    };
    intl = closure_0(closure_2[17]).intl;
    obj4.accessibilityLabel = intl.string(closure_0(closure_2[17]).t.RhtzFe);
    obj4.children = children;
    obj1.children = tmp(CustomScrollView, obj4);
    return tmp(tmp2, obj1);
  }
}
get_ActivityIndicator = fn(17);
({ View: closure_4, StyleSheet, ScrollView: hasOwnProperty } = get_ActivityIndicator);
const DraftType = fn(8449).DraftType;
const ImageCarouselConstants = fn(11910);
const IMAGE_CAROUSEL_EXPERIMENT_TILE_MARGIN = ImageCarouselConstants.IMAGE_CAROUSEL_EXPERIMENT_TILE_MARGIN;
const IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING = ImageCarouselConstants.IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING;
let closure_10 = ImageCarouselConstants.IMAGE_CAROUSEL_TILE_HEIGHT;
const jsxProd = fn(21);
({ jsx: closure_11, jsxs: closure_12 } = jsxProd);
const createStyles = fn(5398);
let obj = {
  container: { width: "100%" },
  pressableContainer: { marginHorizontal: 4 },
  tileContainer: {
    position: "relative",
    minWidth: 60,
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
    overflow: "hidden",
    borderRadius: nativeDefault.radii.md - 1,
  },
  decorationsContainer: null,
  highlightedTileContainer: null,
  closeButton: null,
  scrollview: null,
  closeContainer: null,
  closeButtonIcon: null,
  altTagText: null,
  iconContainer: null,
  spoilerOverlay: null,
  footerRightContainer: null,
};
let obj4 = {};
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj4.flex = 1;
obj4.flexDirection = "row";
obj4.justifyContent = "space-between";
obj4.alignItems = "flex-end";
obj4.padding = 4;
obj.decorationsContainer = obj4;
let obj3 = {
  position: "relative",
  minWidth: 60,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  overflow: "hidden",
  borderRadius: nativeDefault.radii.md - 1,
};
obj.highlightedTileContainer = {
  borderColor: nativeDefault.colors.INTERACTIVE_TEXT_ACTIVE,
  borderStyle: "solid",
  borderWidth: 2,
  borderRadius: 10,
};
const rect = { position: "absolute", top: -1 * IMAGE_CAROUSEL_EXPERIMENT_TILE_MARGIN, right: 2 };
obj.closeButton = rect;
obj.scrollview = { paddingTop: IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING };
let size = {
  height: 20,
  width: 20,
  borderRadius: 20,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM_LIGHTBOX,
};
obj.closeContainer = size;
let obj5 = {
  borderColor: nativeDefault.colors.INTERACTIVE_TEXT_ACTIVE,
  borderStyle: "solid",
  borderWidth: 2,
  borderRadius: 10,
};
obj.closeButtonIcon = {
  borderRadius: nativeDefault.radii.lg,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
  tintColor: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT,
};
let obj6 = {
  borderRadius: nativeDefault.radii.lg,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
  tintColor: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT,
};
obj.altTagText = {
  paddingHorizontal: nativeDefault.space.PX_4,
  lineHeight: 20,
  backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM_LIGHTBOX,
  borderRadius: nativeDefault.radii.xs,
  textTransform: "uppercase",
};
let obj7 = {
  paddingHorizontal: nativeDefault.space.PX_4,
  lineHeight: 20,
  backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM_LIGHTBOX,
  borderRadius: nativeDefault.radii.xs,
  textTransform: "uppercase",
};
obj.iconContainer = {
  backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM_LIGHTBOX,
  borderRadius: nativeDefault.radii.sm,
  padding: nativeDefault.space.PX_4,
};
let merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj.spoilerOverlay = {};
const rect1 = {
  position: "absolute",
  bottom: 4,
  right: 4,
  alignItems: "center",
  justifyContent: "center",
  alignContent: "center",
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  padding: 4,
  borderRadius: 20,
  opacity: 0.85,
};
obj.footerRightContainer = rect1;
const state = createStyles.createStyles(obj);
let closure_14 = {
  code: "(function ImageCarouselTsx1(){let[withTiming,animatedStylePropValue,STANDARD_EASING,withSpring]=this.__closure;return{opacity:withTiming(animatedStylePropValue.get(),{duration:300,easing:STANDARD_EASING},'respect-motion-settings'),transform:[{scale:withSpring(animatedStylePropValue.get(),{stiffness:80,damping:6,mass:0.3},'respect-motion-settings')}]};})",
};
let obj8 = {
  backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM_LIGHTBOX,
  borderRadius: nativeDefault.radii.sm,
  padding: nativeDefault.space.PX_4,
};
const obj9 = {};
size = fn(2);
let result = size.fileFinishedImporting("components_native/chat/ImageCarousel.tsx");

export default noop.memo(function ImageCarousel(arg0) {
  ({ attachments, channelId } = arg0);
  ({ headerElement, highlightThumbnails } = arg0);
  if (highlightThumbnails === undefined) {
    highlightThumbnails = false;
  }
  let onRemove;
  noop = undefined;
  let tmp = null != attachments;
  if (tmp) {
    tmp = attachments.length > 0;
  }
  items = [channelId];
  onRemove = noop.useCallback((arg0) => {
    UploadAttachmentActionCreatorsDefault.remove(channelId, arg0, DraftType.ChannelMessage);
  }, items);
  const items1 = [channelId, onRemove];
  noop = noop.useCallback((arg0, arg1) => {
    if (callback != null) {
      tmp(arg0);
    }
    items = [arg1];
    MediaKeyboardUtils.addImagesFromPicker(channelId, items, Upload.UploadOrigin.IMAGE_EDITOR);
  }, items1);
  if (!tmp) {
    tmp = null != headerElement;
  }
  const obj = { visible: tmp, children: null };
  const items2 = [headerElement];
  let mapped = null;
  if (null != attachments) {
    const _Object = Object;
    const values = Object.values(attachments);
    mapped = values.map((upload) =>
      closure_2_11(Tile, { channelId, highlightThumbnails, onEdit, onRemove, upload }, upload.uniqueId),
    );
  }
  items2[1] = mapped;
  obj.children = items2;
  return closure_12(ImageCarouselRow, obj);
});
export { useTileEntranceAnimatedStyle };
export { UploadAttachmentTile };
export { ImageCarouselTile };
export { ImageCarouselRow };
