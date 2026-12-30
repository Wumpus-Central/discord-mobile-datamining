// discord_app/modules/explicit_media_redaction/hooks/useExplicitMediaAttachmentsForMessage.tsx
import ObscuredMediaUtils from "../ObscuredMediaUtils.tsx";
import ExplicitMediaRedactionModels from "../ExplicitMediaRedactionModels.tsx";
import MessageStore from "../../../stores/MessageStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting(
  "modules/explicit_media_redaction/hooks/useExplicitMediaAttachmentsForMessage.tsx",
);

export function useRedactableMediaAttachmentsForMessage(channelId, messageId, attachmentId) {
  _require = channelId;
  dependencyMap = messageId;
  closure_2 = attachmentId;
  items = [closure_2];
  const stateFromStores = require("useStateFromStores").useStateFromStores(items, () =>
    MessageStore.getMessage(closure_0, closure_1),
  );
  const obj = require("useStateFromStores");
  closure_3 = require("useContentHarmTypes").useEnabledHarmTypesBitmaskForMessage(stateFromStores);
  if (null == stateFromStores) {
    return [];
  } else {
    const attachments = stateFromStores.getContentMessage().attachments;
    return attachments.filter(
      undefined !== attachmentId
        ? (url) => url.url === closure_2 || url.id === tmp
        : (media) => {
            const obj = ObscuredMediaUtils;
            return obj.isMediaObscuredForHarmTypes(
              { type: ExplicitMediaRedactionModels.ObscuredMediaTypes.Attachment, media },
              closure_3,
            );
          },
    );
  }
  const obj3 = require("useContentHarmTypes");
}
export function useRedactableMediaEmbedsForMessage(channelId, messageId, embedId) {
  _require = channelId;
  dependencyMap = messageId;
  closure_2 = embedId;
  items = [closure_2];
  const stateFromStores = require("useStateFromStores").useStateFromStores(items, () =>
    MessageStore.getMessage(closure_0, closure_1),
  );
  const obj = require("useStateFromStores");
  closure_3 = require("useContentHarmTypes").useEnabledHarmTypesBitmaskForMessage(stateFromStores);
  if (null == stateFromStores) {
    return [];
  } else {
    let found;
    if (stateFromStores != null) {
      const embeds = stateFromStores.embeds;
      if (embeds != null) {
        found = embeds.filter(tmp2);
      }
    }
    if (found == null) {
      found = [];
    }
    return found;
  }
  const obj2 = require("useContentHarmTypes");
}
export function useRedactableComponentMediaForMessage(arg0, arg1, arg2) {
  _require = arg0;
  dependencyMap = arg1;
  closure_2 = arg2;
  items = [closure_2];
  const stateFromStores = require("useStateFromStores").useStateFromStores(items, () =>
    MessageStore.getMessage(closure_0, closure_1),
  );
  const obj = require("useStateFromStores");
  const tmp = _require;
  closure_3 = require("useContentHarmTypes").useEnabledHarmTypesBitmaskForMessage(stateFromStores);
  if (null == stateFromStores) {
    return [];
  } else {
    closure_4 =
      undefined !== arg2
        ? (url) => url.url === closure_2
        : (media) => {
            const obj = ObscuredMediaUtils;
            return obj.isMediaObscuredForHarmTypes(
              { type: ExplicitMediaRedactionModels.ObscuredMediaTypes.GenericMedia, media },
              closure_3,
            );
          };
    const result = tmp(8845).findMessageComponentMedia(stateFromStores.getContentMessage());
    return result.filter((attachmentId) => {
      let tmp = null != attachmentId.attachmentId;
      if (tmp) {
        tmp = closure_1_4(attachmentId);
      }
      return tmp;
    });
  }
  const obj3 = require("useContentHarmTypes");
}
export function useHasReportableMediaForMessage(arg0, arg1) {
  _require = arg0;
  dependencyMap = arg1;
  items = [MessageStore];
  const stateFromStores = require("useStateFromStores").useStateFromStores(items, () =>
    MessageStore.getMessage(closure_0, closure_1),
  );
  let obj = require("useStateFromStores");
  closure_3 = require("useContentHarmTypes").useEnabledHarmTypesBitmaskForMessage(stateFromStores);
  if (null == stateFromStores) {
    let items1 = [];
  } else {
    const attachments = stateFromStores.getContentMessage().attachments;
    items1 = attachments.filter((media) => {
      const obj = ObscuredMediaUtils;
      return obj.isMediaObscuredForHarmTypes(
        { type: ExplicitMediaRedactionModels.ObscuredMediaTypes.Attachment, media },
        closure_3,
      );
    });
  }
  closure_129_0 = arg0;
  closure_129_1 = arg1;
  const obj3 = require("useContentHarmTypes");
  const items2 = [MessageStore];
  const stateFromStores1 = require("useStateFromStores").useStateFromStores(items2, () =>
    MessageStore.getMessage(closure_0, closure_1),
  );
  const tmpResult = require("useStateFromStores");
  closure_129_3 = require("useContentHarmTypes").useEnabledHarmTypesBitmaskForMessage(stateFromStores1);
  if (null == stateFromStores1) {
    let items3 = [];
  } else {
    items3 = undefined;
    if (stateFromStores1 != null) {
      const embeds = stateFromStores1.embeds;
      if (embeds != null) {
        items3 = embeds.filter((media) => {
          const obj = ObscuredMediaUtils;
          return obj.isMediaObscuredForHarmTypes(
            { type: ExplicitMediaRedactionModels.ObscuredMediaTypes.Embed, media },
            closure_3,
          );
        });
      }
    }
    if (items3 == null) {
      items3 = [];
    }
  }
  closure_130_0 = arg0;
  closure_130_1 = arg1;
  const tmpResult5 = require("useContentHarmTypes");
  const items4 = [MessageStore];
  const stateFromStores2 = require("useStateFromStores").useStateFromStores(items4, () =>
    MessageStore.getMessage(closure_0, closure_1),
  );
  const tmpResult6 = require("useStateFromStores");
  closure_130_3 = require("useContentHarmTypes").useEnabledHarmTypesBitmaskForMessage(stateFromStores2);
  if (null == stateFromStores2) {
    let items5 = [];
  } else {
    closure_130_4 = (media) => {
      const obj = ObscuredMediaUtils;
      return obj.isMediaObscuredForHarmTypes(
        { type: ExplicitMediaRedactionModels.ObscuredMediaTypes.GenericMedia, media },
        closure_3,
      );
    };
    const result = tmp(8845).findMessageComponentMedia(stateFromStores2.getContentMessage());
    items5 = result.filter((attachmentId) => {
      let tmp = null != attachmentId.attachmentId;
      if (tmp) {
        tmp = closure_1_4(attachmentId);
      }
      return tmp;
    });
    const tmpResult8 = tmp(8845);
  }
  return items1.length > 0 || items3.length > 0 || items5.length > 0;
}
