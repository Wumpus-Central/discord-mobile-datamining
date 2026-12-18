// discord_app/modules/share/native/EditableShareAttachments.tsx
import UploadDefault from "../../../lib/uploader/Upload.tsx";
import AnalyticsLocationDefault from "../../app_analytics/AnalyticsLocation.tsx";
import MediaDraftAnalytics from "../../media_uploads/MediaDraftAnalytics.tsx";
import ShareUtils from "ShareUtils.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
function EditableShareAttachmentTile(attachment) {
  attachment = attachment.attachment;
  const onUpdate = attachment.onUpdate;
  const onRemove = attachment.onRemove;
  const onEditDescription = attachment.onEditDescription;
  const appEntryKey = attachment.appEntryKey;
  const disabled = attachment.disabled;
  closure_6 = appEntryKey.useRef(0);
  items = [attachment, disabled];
  const effect = appEntryKey.useEffect(
    () => () => {
      ref.current = ref.current + 1;
    },
    items,
  );
  const items1 = [attachment];
  const memo = appEntryKey.useMemo(() => {
    const obj = {};
    const tmp = UploadDefault;
    const merged = Object.assign(ShareUtils.getSharedAttachmentUploadItem(attachment));
    obj.id = attachment.id;
    const tmp3 = new tmp(obj);
    let flag = attachment.spoiler;
    if (flag == null) {
      flag = false;
    }
    tmp3.spoiler = flag;
    let description = attachment.description;
    if (description == null) {
      description = null;
    }
    tmp3.description = description;
    return tmp3;
  }, items1);
  const items2 = [, ,];
  ({ id: arr3[0], name: arr3[1] } = attachment);
  items2[2] = onUpdate;
  const callback = appEntryKey.useCallback((uri) => {
    const size = {
      uri: uri.uri,
      name: null,
      mimeType: null,
      width: null,
      height: null,
      originalSize: "fileFinishedImporting",
    };
    let name = uri.filename;
    if (name == null) {
      name = attachment.name;
    }
    size.name = name;
    ({ mimeType: obj.mimeType, width: obj.width, height: obj.height } = uri);
    onUpdate(attachment.id, size);
  }, items2);
  const items3 = [attachment, memo, onUpdate];
  const callback1 = appEntryKey.useCallback((spoiler2) => {
    const result = MediaDraftAnalytics.trackMediaDraftUpdate(memo, spoiler2, AnalyticsLocationDefault.SHARE_SHEET);
    onUpdate(attachment.id, spoiler2);
  }, items3);
  const items4 = [appEntryKey, memo, callback1, attachment, onRemove, callback, onEditDescription, disabled];
  const callback2 = appEntryKey.useCallback(
    onEditDescription(function* () {
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp5 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj4 = { value, done: true };
          return obj4;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c4 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else {
              closure_129_0 = undefined;
              closure_129_1 = undefined;
              closure_129_2 = undefined;
              closure_129_3 = undefined;
              closure_129_4 = undefined;
              if (disabled) {
                c4 = 3;
              } else {
                const sum = ref.current + 1;
                ref.current = sum;
                closure_129_0 = sum;
                const size = spoiler(tmp3[5]).getSharedAttachmentUploadItem(attachment);
                closure_129_1 = size;
                const obj3 = spoiler(tmp3[8]);
                const uri = size.uri;
                let width;
                if (!memo.isImage) {
                  width = size.width;
                }
                let height;
                if (!memo.isImage) {
                  height = size.height;
                }
                c3 = 1;
                c4 = 1;
                const obj6 = {
                  value: obj3.getImageDimensionsIfMissing(uri, width, height, size.filename),
                  done: false,
                };
                return obj6;
              }
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 !== 2) {
            closure_129_2 = value;
            if (closure_129_0 === closure_130_6.current) {
              const obj7 = {};
              const merged = Object.assign(closure_129_1);
              const merged1 = Object.assign(closure_129_2);
              obj7.id = closure_130_0.id;
              closure_129_3 = obj7;
              const tmp52 = new tmp2(tmp3[4])(closure_129_3);
              closure_129_4 = tmp52;
              closure_129_4.spoiler = closure_130_7.spoiler;
              closure_129_4.description = closure_130_7.description;
              const obj8 = {
                type: "share",
                source: spoiler(tmp3[10]).MediaDraftActionsSource.DRAFT_ATTACHMENT,
                appEntryKey: closure_130_4,
                upload: closure_129_4,
                analyticsLocation: tmp2(tmp3[7]).SHARE_SHEET,
                spoiler: null,
                onUpdate: null,
                onRemove: null,
                onEdit: null,
                onAddDescription: null,
              };
              spoiler = closure_130_0.spoiler;
              if (spoiler == null) {
                spoiler = false;
              }
              obj8.spoiler = spoiler;
              obj8.onUpdate = closure_130_9;
              obj8.onRemove = closure_130_2;
              obj8.onEdit = closure_130_8;
              obj8.onAddDescription = function onAddDescription() {
                onUpdate(onRemove[11]).hideActionSheet();
                source({
                  source,
                  initialValue: description.description,
                  onSave(description) {
                    return closure_1_9({ description });
                  },
                });
              };
              tmp2(tmp3[9])(obj8);
              const tmp59 = tmp2(tmp3[9]);
            }
          }
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        } catch (tmp29) {
          c4 = tmp;
          throw tmp29;
        }
      }
    }),
    items4,
  );
  let obj = { upload: memo, onPress: null, onRemove: null };
  let tmp7;
  if (!disabled) {
    if (memo.isImage) {
      tmp7 = callback2;
    }
  }
  obj.onPress = tmp7;
  let fn;
  if (!disabled) {
    fn = () => onRemove(attachment.id);
  }
  obj.onRemove = fn;
  return disabled(attachment(onRemove[12]).UploadAttachmentTile, obj);
}
const jsx = fn(21).jsx;
const createStyles = fn(5327);
let closure_6 = createStyles.createStyles({ carousel: { marginBottom: 0 } });
let size = fn(2);
let result = size.fileFinishedImporting("modules/share/native/EditableShareAttachments.tsx");

export default function EditableShareAttachments(attachments) {
  attachments = attachments.attachments;
  _require = Object.assign(attachments, Object.assign({ attachments: 0 }));
  const tmp = closure_6();
  return jsx(require("ImageCarousel").ImageCarouselRow, {
    visible: attachments.length > 0,
    scrollToEndOnAdd: false,
    style: closure_6().carousel,
    children: attachments.map((attachment) => {
      const merged = Object.assign(closure_0);
      return <EditableShareAttachmentTile key={attachment.id} attachment={attachment} />;
    }),
  });
}
