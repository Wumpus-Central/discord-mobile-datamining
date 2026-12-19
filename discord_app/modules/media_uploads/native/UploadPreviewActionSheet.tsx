// discord_app/modules/media_uploads/native/UploadPreviewActionSheet.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import PlatformUtils from "../../../utils/PlatformUtils.tsx";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import ToastActionCreatorsDefault from "../../toast/native/ToastActionCreators.tsx";
import utils_UploadUtils from "../../../utils/native/UploadUtils.tsx";
import MediaDraftAnalytics from "../MediaDraftAnalytics.tsx";
import trackMediaDraftActionsOpened from "../trackMediaDraftActionsOpened.tsx";
import MediaKeyboardUtils from "../../media_keyboard/native/MediaKeyboardUtils.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ Image: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const AnalyticEvents = fn(1071).AnalyticEvents;
const ACTION_SHEET_MAX_WIDTH = fn(7721).ACTION_SHEET_MAX_WIDTH;
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
const createStyles = fn(5299);
let obj2 = {
  contentContainer: { padding: 16 },
  imageWrap: {
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
    padding: nativeDefault.space.PX_8,
    borderRadius: nativeDefault.radii.md,
    width: "100%",
  },
  imageContainer: null,
};
let obj3 = {
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  padding: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.md,
  width: "100%",
};
obj2.imageContainer = {
  overflow: "hidden",
  alignSelf: "center",
  borderRadius: nativeDefault.radii.md - nativeDefault.space.PX_4,
};
let closure_11 = createStyles.createStyles(obj2);
let size = fn(2);
let result = size.fileFinishedImporting("modules/media_uploads/native/UploadPreviewActionSheet.tsx");

export default function UploadPreviewActionSheet(onAdd) {
  onAdd = onAdd.onAdd;
  const onEdit = onAdd.onEdit;
  const onRemove = onAdd.onRemove;
  ({ onUpdate: _slicedToArray, onSetThumbnail, onClose: noop, spoiler } = onAdd);
  const analyticsLocation = onAdd.analyticsLocation;
  let flag = onAdd.disableAddDescription;
  if (flag === undefined) {
    flag = false;
  }
  const upload = onAdd.upload;
  const source = onAdd.source;
  let isVideo;
  let width;
  c15 = undefined;
  const tmp = isVideo();
  closure_9 = tmp;
  const id = upload.id;
  isVideo = upload.isVideo;
  ({ isImage, isThumbnail } = upload);
  const item = upload.item;
  let mimeType;
  if ("" !== upload.mimeType) {
    mimeType = upload.mimeType;
  }
  onEdit(onRemove[8])(
    item.platform === onAdd(onRemove[9]).UploadPlatform.REACT_NATIVE,
    "Upload must be a React Native upload item.",
  );
  width = onEdit(onRemove[10])().width;
  const bottom = onEdit(onRemove[11])().bottom;
  onEdit(onRemove[12])(() => {
    const result = trackMediaDraftActionsOpened.trackMediaDraftActionsOpened(upload, source, analyticsLocation);
    return () => {
      if (closure_1_4 != null) {
        tmp();
      }
    };
  });
  items = [width, item, tmp];
  let size = noop.useMemo(() => {
    ({ height, width } = item);
    const width1 =
      Math.min(width, ACTION_SHEET_MAX_WIDTH) -
      2 * closure_9.contentContainer.padding -
      2 * closure_9.imageWrap.padding;
    if (null != height) {
      if (null != width) {
        if (0 !== height) {
          if (0 !== width) {
            const _Math = Math;
            const result = width1 / Math.max(width, height);
            const size = { width: width * result, height: height * result };
            return size;
          }
        }
        return { width: 300, height: 300 };
      }
    }
    return { width: width1, height: width1 };
  }, items);
  const items1 = [onRemove, id];
  const items2 = [onAdd];
  const callback = noop.useCallback(() => {
    ActionSheetActionCreatorsDefault.hideActionSheet();
    if (onRemove != null) {
      tmp2(id);
    }
  }, items1);
  const items3 = [onEdit, item, mimeType, analyticsLocation];
  const callback1 = noop.useCallback(() => {
    ActionSheetActionCreatorsDefault.hideActionSheet();
    if (onAdd != null) {
      onAdd();
    }
  }, items2);
  const items4 = [isVideo, item];
  const callback2 = noop.useCallback(() => {
    onEdit(onRemove[14]).hideActionSheet();
    width = item.width;
    const height = item.height;
    let tmp4 = null != width;
    if (tmp4) {
      tmp4 = null != height;
    }
    if (tmp4) {
      tmp4 = width > 0;
    }
    if (tmp4) {
      tmp4 = height > 0;
    }
    closure_2 = tmp4;
    c3 = false;
    closure_4 = Date.now();
    let obj = onEdit(onRemove[14]);
    const size = { uri: item.uri, freeStyleCropEnabled: true, width: null, height: null };
    let tmp5;
    if (null != width) {
      if (width > 0) {
        tmp5 = width;
      }
    }
    size.width = tmp5;
    let tmp6;
    if (null != height) {
      if (height > 0) {
        tmp6 = height;
      }
    }
    size.height = tmp6;
    const tmpResult = onEdit(onRemove[15]);
    const launchCropperResult = onEdit(onRemove[15]).launchCropper(size);
    onEdit(onRemove[15])
      .launchCropper(size)
      .then((cropRect) => {
        const diff = Date.now() - closure_4;
        let tmp6;
        let tmp7;
        const result = MediaKeyboardUtils.cropResultToUploadItem(cropRect);
        if (closure_2) {
          cropRect = cropRect.cropRect;
          let tmp8;
          if (tmp2Result.isIOS()) {
            let tmp11 = width !== height;
            if (tmp11) {
              const _Math = Math;
              tmp11 = Math.abs(tmp9 / tmp10 - cropRect.height / cropRect.width) <= 0.1;
            }
            tmp8 = tmp11;
          }
          let tmp12 = !tmp8;
          if (!tmp8) {
            tmp12 = null != cropRect;
          }
          if (tmp12) {
            let tmp15 = width - cropRect.width > 3;
            if (!tmp15) {
              tmp15 = height - cropRect.height > 3;
            }
            tmp12 = tmp15;
          }
          tmp7 = tmp12;
          tmp6 = tmp8;
          tmp2Result = PlatformUtils;
        }
        AnalyticsUtilsDefault.track(AnalyticEvents.MEDIA_DRAFT_EDITOR_SESSION_COMPLETED, {
          outcome: "saved",
          cropped: tmp7,
          rotated: tmp6,
          mime_type: mimeType,
          duration_ms: diff,
          location: analyticsLocation,
        });
        c3 = true;
        if (onEdit != null) {
          onEdit(result);
        }
        if (closure_2) {
          const obj4 = { cropped: tmp7, rotated: tmp6, mime_type: mimeType };
          const result1 = MediaDraftAnalytics.trackMediaDraftEdited(obj4, analyticsLocation);
          const tmp2Result2 = MediaDraftAnalytics;
        }
        const obj2 = {
          outcome: "saved",
          cropped: tmp7,
          rotated: tmp6,
          mime_type: mimeType,
          duration_ms: diff,
          location: analyticsLocation,
        };
      })
      .catch((error) => {
        if (!c3) {
          let str = "error";
          if ("E_PICKER_CANCELLED" === error.code) {
            str = "canceled";
          }
          const obj2 = { outcome: str, mime_type: mimeType, duration_ms: null, location: null };
          const _Date = Date;
          obj2.duration_ms = Date.now() - closure_4;
          obj2.location = analyticsLocation;
          AnalyticsUtilsDefault.track(AnalyticEvents.MEDIA_DRAFT_EDITOR_SESSION_COMPLETED, obj2);
        }
        if ("E_PICKER_CANCELLED" !== error.code) {
          const obj4 = { text: error.message, variant: "critical" };
          ToastActionCreatorsDefault.open("CROP_ERROR", obj4);
        }
      });
    const nextPromise = onEdit(onRemove[15])
      .launchCropper(size)
      .then((cropRect) => {
        const diff = Date.now() - closure_4;
        let tmp6;
        let tmp7;
        const result = MediaKeyboardUtils.cropResultToUploadItem(cropRect);
        if (closure_2) {
          cropRect = cropRect.cropRect;
          let tmp8;
          if (tmp2Result.isIOS()) {
            let tmp11 = width !== height;
            if (tmp11) {
              const _Math = Math;
              tmp11 = Math.abs(tmp9 / tmp10 - cropRect.height / cropRect.width) <= 0.1;
            }
            tmp8 = tmp11;
          }
          let tmp12 = !tmp8;
          if (!tmp8) {
            tmp12 = null != cropRect;
          }
          if (tmp12) {
            let tmp15 = width - cropRect.width > 3;
            if (!tmp15) {
              tmp15 = height - cropRect.height > 3;
            }
            tmp12 = tmp15;
          }
          tmp7 = tmp12;
          tmp6 = tmp8;
          tmp2Result = PlatformUtils;
        }
        AnalyticsUtilsDefault.track(AnalyticEvents.MEDIA_DRAFT_EDITOR_SESSION_COMPLETED, {
          outcome: "saved",
          cropped: tmp7,
          rotated: tmp6,
          mime_type: mimeType,
          duration_ms: diff,
          location: analyticsLocation,
        });
        c3 = true;
        if (onEdit != null) {
          onEdit(result);
        }
        if (closure_2) {
          const obj4 = { cropped: tmp7, rotated: tmp6, mime_type: mimeType };
          const result1 = MediaDraftAnalytics.trackMediaDraftEdited(obj4, analyticsLocation);
          const tmp2Result2 = MediaDraftAnalytics;
        }
        const obj2 = {
          outcome: "saved",
          cropped: tmp7,
          rotated: tmp6,
          mime_type: mimeType,
          duration_ms: diff,
          location: analyticsLocation,
        };
      });
  }, items3);
  const memo = noop.useMemo(() => {
    const obj = utils_UploadUtils;
    return obj.getCaptionLabel(utils_UploadUtils.getType(item.uri), isVideo, item);
  }, items4);
  let tmp14 = isImage;
  if (isImage) {
    tmp14 = !flag;
  }
  let tmp15 = !tmp2;
  if (!(undefined !== isThumbnail && isThumbnail)) {
    tmp15 = !onAdd.disableSpoiler;
  }
  let tmp22Result11 = null != onSetThumbnail;
  let tmp6 = onEdit(onRemove[8]);
  [tmp18, c15] = noop.useState(undefined);
  let sum2;
  if (null != tmp18) {
    const sum = tmp18 + bottom;
    const sum1 = sum + tmp4(tmp5[7]).space.PX_32;
    sum2 = sum1 + tmp4(tmp5[7]).space.PX_16;
  }
  if (isImage) {
    isImage = null != onEdit;
  }
  let obj2 = { scrollable: true, startHeight: sum2, children: null };
  let obj3 = { contentContainerStyle: null, children: null };
  const tmp17 = _slicedToArray(noop.useState(undefined), 2);
  obj3.contentContainerStyle = { padding: onEdit(onRemove[7]).space.PX_16, paddingBottom: bottom };
  const obj5 = {
    spacing: 16,
    onLayout(nativeEvent) {
      _undefined(nativeEvent.nativeEvent.layout.height);
    },
    children: null,
  };
  const items5 = [closure_9(onAdd(onRemove[25]).Text, { variant: "body-md/semibold", children: item.filename }), , ,];
  const obj7 = { style: tmp.imageWrap, children: null };
  const obj8 = { style: null, children: null };
  const items6 = [tmp.imageContainer, { width: size.width, height: size.height }];
  obj8.style = items6;
  let obj4 = { padding: onEdit(onRemove[7]).space.PX_16, paddingBottom: bottom };
  const obj6 = { variant: "body-md/semibold", children: item.filename };
  if (tmp7Result.isIOS()) {
    if (isVideo) {
      const uri = item.uri;
      if (uri.startsWith("file://")) {
        const obj9 = {
          style: null,
          source: null,
          muted: true,
          paused: true,
          preventsDisplaySleepDuringVideoPlayback: false,
        };
        const size1 = { width: null, height: null };
        ({ width: obj12.width, height: obj12.height } = size);
        obj9.style = size1;
        const obj10 = { uri: item.uri };
        obj9.source = obj10;
        let tmp22Result = tmp22(tmp7(tmp5[26]).VideoComponent, obj9);
      }
      const items7 = [tmp22Result];
      let tmp22Result7 = null != memo && "" !== memo;
      if (tmp22Result7) {
        const obj11 = { label: memo };
        tmp22Result7 = tmp22(tmp7(tmp5[27]).Caption, obj11);
      }
      items7[1] = tmp22Result7;
      obj8.children = items7;
      obj7.children = tmp23(tmp24, obj8);
      items5[1] = tmp22(tmp24, obj7);
      if (!tmp14) {
        if (!tmp15) {
          if (!tmp22Result11) {
            let tmp23Result = null;
          }
          items5[2] = tmp23Result;
          if (null != onRemove) {
            const obj13 = {
              icon: tmp22(tmp7(tmp5[37]).TrashIcon, { size: "sm", color: "control-primary-text-default" }),
              text: null,
              onPress: null,
              variant: "destructive",
            };
            const intl6 = tmp7(tmp5[31]).intl;
            obj13.text = intl6.string(tmp7(tmp5[31]).t["40jBO/"]);
            obj13.onPress = callback;
            let tmp22Result8 = tmp22(tmp7(tmp5[36]).Button, obj13);
          } else {
            tmp22Result8 = null;
            if (null != onAdd) {
              const obj14 = {
                icon: tmp22(tmp7(tmp5[30]).ImageFileIcon, { size: "sm", color: "control-primary-text-default" }),
                text: null,
                onPress: null,
              };
              const intl5 = tmp7(tmp5[31]).intl;
              obj14.text = intl5.string(tmp7(tmp5[31]).t.s7oPyG);
              obj14.onPress = callback1;
              tmp22Result8 = tmp22(tmp7(tmp5[36]).Button, obj14);
            }
          }
          items5[3] = tmp22Result8;
          obj5.children = items5;
          obj3.children = tmp23(tmp7(tmp5[24]).Stack, obj5);
          obj2.children = tmp22(tmp7(tmp5[23]).BottomSheetScrollView, obj3);
          return tmp22(tmp7(tmp5[22]).BottomSheet, obj2);
        }
      }
      let tmp22Result9 = null;
      if (tmp14) {
        const obj15 = {
          icon: tmp22(tmp7(tmp5[30]).ImageFileIcon, {}),
          onPress: onAdd.onAddDescription,
          label: null,
          arrow: true,
        };
        const intl = tmp7(tmp5[31]).intl;
        obj15.label = intl.string(tmp7(tmp5[31]).t["5S2AK+"]);
        tmp22Result9 = tmp22(tmp7(tmp5[29]).TableRow, obj15);
      }
      const items8 = [tmp22Result9, , ,];
      let tmp22Result10 = null;
      if (tmp15) {
        const obj16 = {
          icon: tmp22(tmp7(tmp5[33]).SpoilerIcon, {}),
          onPress: function markSpoiler() {
            ActionSheetActionCreatorsDefault.hideActionSheet();
            _slicedToArray({ spoiler: !spoiler });
          },
          label: null,
          checked: null,
        };
        const intl2 = tmp7(tmp5[31]).intl;
        obj16.label = intl2.string(tmp7(tmp5[31]).t["gsI+xC"]);
        obj16.checked = spoiler;
        tmp22Result10 = tmp22(tmp7(tmp5[32]).TableCheckboxRow, obj16);
      }
      items8[1] = tmp22Result10;
      if (tmp22Result11) {
        const obj17 = { icon: tmp22(tmp7(tmp5[34]).ImageIcon, {}), label: null, onPress: null, checked: null };
        const intl3 = tmp7(tmp5[31]).intl;
        obj17.label = intl3.string(tmp7(tmp5[31]).t.ews2pj);
        obj17.onPress = onSetThumbnail;
        obj17.checked = tmp2;
        tmp22Result11 = tmp22(tmp7(tmp5[32]).TableCheckboxRow, obj17);
      }
      items8[2] = tmp22Result11;
      let tmp22Result12 = null;
      if (isImage) {
        const obj18 = {
          icon: tmp22(tmp7(tmp5[35]).PencilSparkleIcon, {}),
          onPress: callback2,
          label: null,
          arrow: true,
        };
        const intl4 = tmp7(tmp5[31]).intl;
        obj18.label = intl4.string(tmp7(tmp5[31]).t.b0y3DL);
        tmp22Result12 = tmp22(tmp7(tmp5[29]).TableRow, obj18);
      }
      const obj19 = { hasIcons: true, children: null };
      items8[3] = tmp22Result12;
      obj19.children = items8;
      tmp23Result = tmp23(tmp7(tmp5[28]).TableRowGroup, obj19);
    }
  }
  tmp22Result = tmp22(spoiler, { style: { width: size.width, height: size.height }, source: { uri: item.uri } });
  const obj20 = { style: { width: size.width, height: size.height }, source: { uri: item.uri } };
  tmp7Result = onAdd(onRemove[17]);
}
