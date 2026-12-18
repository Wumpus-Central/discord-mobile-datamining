// discord_app/modules/media_uploads/native/ChannelUploadPreviewActionSheet.tsx
import AnalyticsLocationDefault from "../../app_analytics/AnalyticsLocation.tsx";
import UploadAttachmentActionCreatorsDefault from "../../../actions/UploadAttachmentActionCreators.tsx";
import AddImageDescriptionModalActionCreators from "../../image_upload/native/AddImageDescriptionModalActionCreators.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import UploadAttachmentStore from "../../../stores/UploadAttachmentStore.tsx";

require = fn;
const DraftType = fn(8377).DraftType;
const jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/media_uploads/native/ChannelUploadPreviewActionSheet.tsx");

export default function ChannelUploadPreviewActionSheet(channelId) {
  channelId = channelId.channelId;
  let upload = channelId.upload;
  let merged = Object.assign(channelId, Object.assign({ channelId: 0, upload: 0 }));
  let item;
  const tmp2 = upload(item[4])(channelId, upload);
  const tmp3 = upload(item[5])(channelId, upload);
  upload(item[6])(
    upload.item.platform === channelId(item[7]).UploadPlatform.REACT_NATIVE,
    "Upload must be a React Native upload item.",
  );
  item = upload.item;
  const obj = {};
  const tmp4 = upload(item[6]);
  const merged1 = Object.assign(merged);
  obj.upload = upload;
  obj.spoiler = upload.spoiler;
  obj.analyticsLocation = upload(item[9]).CHANNEL_UPLOAD_PREVIEW;
  obj.onUpdate = function onUpdate(arg0) {
    const obj2 = {};
    const merged = Object.assign(arg0);
    obj2.location = AnalyticsLocationDefault.CHANNEL_UPLOAD_PREVIEW;
    return UploadAttachmentActionCreatorsDefault.update(channelId, upload.id, DraftType.ChannelMessage, obj2);
  };
  obj.onAddDescription = function onAddDescription() {
    upload = UploadAttachmentStore.getUpload(channelId, upload.id, DraftType.ChannelMessage);
    let obj2 = { source: item, initialValue: null, onSave: null };
    let description;
    if (upload != null) {
      description = upload.description;
    }
    obj2.initialValue = description;
    obj2.onSave = function onSave(description) {
      const obj2 = {};
      const merged = Object.assign(upload.getUpload(channelId, user.id, DraftType.ChannelMessage));
      obj2.description = description;
      obj2.location = upload(item[9]).CHANNEL_UPLOAD_PREVIEW;
      return upload(item[10]).update(channelId, user.id, DraftType.ChannelMessage, obj2);
    };
    const result = AddImageDescriptionModalActionCreators.openImageDescriptionModal(obj2);
  };
  let tmp9;
  if (tmp2) {
    tmp9 = tmp3;
  }
  obj.onSetThumbnail = tmp9;
  return jsx(upload(item[8]), {});
}
