// discord_app/modules/media_viewer/native/components/MediaShareActions.tsx
import util from "../../../../intl/index.native.tsx";
import asyncRequireImpl from "../../../../../_runtime/02128_asyncRequireImpl.js";
import useChatLayout from "../../../chat/native/useChatLayout.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import transitionToChannel from "../../../routing/transitionToChannel.tsx";
import MediaFormatTesters from "../../../messages/MediaFormatTesters.tsx";
import ToastUtils from "../../../toast/native/ToastUtils.tsx";
import LinkIcon from "../../../../design/components/Icon/native/redesign/generated/LinkIcon.tsx";
import CopyIcon from "../../../../design/components/Icon/native/redesign/generated/CopyIcon.tsx";
import DownloadIcon from "../../../../design/components/Icon/native/redesign/generated/DownloadIcon.tsx";
import ImageWarningIcon from "../../../../design/components/Icon/native/redesign/generated/ImageWarningIcon.tsx";
import ClipboardUtils from "../../../../utils/ClipboardUtils.native.tsx";
import ActionSheet from "../../../../design/components/Sheet/native/ActionSheet.native.tsx";
import ActionSheetRow from "../../../../design/components/Sheet/native/ActionSheetRow.native.tsx";
import MaskedLinkUtils from "../../../../utils/MaskedLinkUtils.tsx";
import MediaViewerAnalyticsManager from "../../MediaViewerAnalyticsManager.tsx";
import MediaSourceUtil from "../MediaSourceUtil.tsx";
import showShareActionSheet from "../../../action_sheet/native/showShareActionSheet.tsx";
import ForwardModalUtils from "../../../forwarding/native/ForwardModalUtils.tsx";
import ForwardingIconDefault from "../../../forwarding/native/ForwardingIcon.tsx";
import ChatArrowRightIcon from "../../../../design/components/Icon/native/redesign/generated/ChatArrowRightIcon.tsx";
import ShareIcon from "../../../../design/components/Icon/native/redesign/generated/ShareIcon.tsx";
import WindowLaunchIcon from "../../../../design/components/Icon/native/redesign/generated/WindowLaunchIcon.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ICYMIStore from "../../../icymi/ICYMIStore.tsx";
import ChannelStore from "../../../../stores/ChannelStore.tsx";
import MessageStore from "../../../../stores/MessageStore.tsx";
import MessagePreviewStore from "../../../../stores/native/MessagePreviewStore.tsx";

require = fn;
function useMediaShareActions(source) {
  source = source.source;
  let disableDownload = source.disableDownload;
  const shareable = source.shareable;
  let stateFromStores;
  let action;
  let sourceURI;
  let callback1;
  let callback2;
  let uri;
  let callback3;
  let callback4;
  let callback5;
  let callback6;
  let callback7;
  let canForwardMessage;
  let videoSourceType;
  let mobileMediaViewerShareExperimentEnabled;
  let prop;
  const channelId = source.channelId;
  const messageId = source.messageId;
  items = [action, stateFromStores, sourceURI];
  let items1 = [channelId, messageId];
  stateFromStores = source(shareable[9]).useStateFromStores(
    items,
    () => {
      let tmp2 = null;
      if (null != channelId) {
        tmp2 = null;
        if (null != messageId) {
          let message = MessageStore.getMessage(tmp, messageId);
          if (message == null) {
            message = MessagePreviewStore.getMessage(messageId);
          }
          if (message == null) {
            message = ICYMIStore.getMessage(messageId);
          }
          tmp2 = message;
        }
      }
      return tmp2;
    },
    items1,
  );
  let obj = source(shareable[9]);
  let result = source(shareable[10]).shouldAgeVerifyForExplicitMedia();
  let obj2 = source(shareable[10]);
  const obscure = source(shareable[11]).getAttachmentObscurityProps({
    attachment: source,
    shouldObscureSpoiler: true,
    enabledContentHarmTypeFlags: 0,
    shouldAgeVerify: result,
  }).obscure;
  const items2 = [source];
  action = messageId.useCallback(() => {
    ActionSheetActionCreatorsDefault.hideActionSheet();
    if (null != source.videoURI) {
      const obj8 = { uri: source.videoURI, mediaType: constants2.VIDEO, contentType: null, fileSize: null };
      ({ contentType: obj3.contentType, size: obj3.fileSize } = source);
      const result = MediaSourceUtil.downloadMediaAssetWithContentType(obj8);
    } else if (null != source.sourceURI) {
      const result1 = MediaFormatTesters.urlMatchesFileExtension(source.sourceURI, refs);
      const obj9 = {
        uri: source.sourceURI,
        mediaType: result1 ? constants2.GIF : constants2.IMAGE,
        contentType: null,
        fileSize: null,
      };
      ({ contentType: obj6.contentType, size: obj6.fileSize } = source);
      const result2 = MediaSourceUtil.downloadMediaAssetWithContentType(obj9);
    }
  }, items2);
  sourceURI = undefined;
  if (null == source.videoURI) {
    if (null == source.embedURI) {
      sourceURI = source.sourceURI;
    }
  }
  const items3 = [sourceURI];
  callback1 = obj4.useCallback(
    channelId(function* () {
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c3 = 2;
          if (0 === v2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              v2(5834).hideActionSheet();
              if (null != sourceURI) {
                dependencyMap = 1;
                v2 = 2;
                c3 = 1;
                const obj5 = { value: tmp3(9208).copyImageToClipboard(sourceURI), done: false };
                return obj5;
              }
              const obj6 = v2(5834);
            }
          } else {
            if (1 === tmp7) {
              dependencyMap = 0;
              const intl = tmp3(1114).intl;
              tmp3(6115).presentFailedToast(intl.string(tmp3(1114).t.PTPbjx));
              const MediaViewerAnalytics2 = tmp3(9107).MediaViewerAnalytics;
              const obj8 = { url: closure_128_8, success: false };
              const result = MediaViewerAnalytics2.trackMediaViewerImageCopied(obj8);
              const obj4 = tmp3(6115);
            } else if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 !== 2) {
              tmp3(9208).presentImageCopied();
              const MediaViewerAnalytics = tmp3(9107).MediaViewerAnalytics;
              const obj9 = { url: closure_128_8, success: true };
              const result1 = MediaViewerAnalytics.trackMediaViewerImageCopied(obj9);
              dependencyMap = 0;
              const obj = tmp3(9208);
            }
            dependencyMap = 0;
            c3 = 3;
            const obj10 = { value, done: true };
            return obj10;
          }
          c3 = 3;
        } catch (tmp35) {
          if (tmp4 === dependencyMap) {
            c3 = tmp2;
            throw tmp35;
          } else {
            v2 = tmp;
          }
        }
      }
    }),
    items3,
  );
  const items4 = [source];
  callback2 = obj4.useCallback(() => {
    ActionSheetActionCreatorsDefault.hideActionSheet();
    showShareActionSheet.showShareActionSheet({ source }, constants.MEDIA_VIEWER);
    const MediaViewerAnalytics = MediaViewerAnalyticsManager.MediaViewerAnalytics;
    const result = MediaViewerAnalytics.trackMediaViewerShareButtonTapped({
      fileSize: source.size,
      mimeType: source.contentType,
    });
  }, items4);
  uri = source.shareURI;
  if (uri == null) {
    uri = source.videoURI;
  }
  if (uri == null) {
    uri = source.sourceURI;
  }
  if (uri == null) {
    uri = source.uri;
  }
  const items5 = [uri];
  callback3 = obj4.useCallback(() => {
    ActionSheetActionCreatorsDefault.hideActionSheet();
    ClipboardUtils.copy(uri);
    ToastUtils.presentLinkCopied();
    const MediaViewerAnalytics = MediaViewerAnalyticsManager.MediaViewerAnalytics;
    const result = MediaViewerAnalytics.trackMediaViewerLinkCopied({ href: uri, success: true });
  }, items5);
  const items6 = [source];
  callback4 = obj4.useCallback(() => {
    ActionSheetActionCreatorsDefault.hideActionSheet();
    if (null != source.sourceURI) {
      const obj3 = {
        href: tmp3.sourceURI,
        onConfirm() {
          disableDownload(shareable[22]).openURL(sourceURI.sourceURI);
        },
      };
      MaskedLinkUtils.handleClick(obj3);
    }
  }, items6);
  const items7 = [stateFromStores, source];
  callback5 = obj4.useCallback(() => {
    ActionSheetActionCreatorsDefault.hideActionSheet();
    if (null != stateFromStores) {
      if ("embed" !== source.accessoryType) {
        const attachmentId = source.attachmentId;
        if (null != attachmentId) {
          const obj3 = {
            message: stateFromStores,
            source: "media-viewer",
            initialSelectedDestinations: "t",
            forwardOptions: "Connection Entrypoint URL",
          };
          const obj4 = { onlyAttachmentIds: null };
          items = [attachmentId];
          obj4.onlyAttachmentIds = items;
          obj3.forwardOptions = obj4;
          ForwardModalUtils.openForwardModal(obj3);
        }
      } else {
        const obj6 = {
          message: stateFromStores,
          source: "media-viewer",
          initialSelectedDestinations: "t",
          forwardOptions: "Connection Entrypoint URL",
        };
        const obj7 = { onlyEmbedIndices: null };
        const items1 = [source.mediaIndex];
        obj7.onlyEmbedIndices = items1;
        obj6.forwardOptions = obj7;
        ForwardModalUtils.openForwardModal(obj6);
      }
    }
  }, items7);
  const items8 = [source];
  callback6 = obj4.useCallback(() => {
    ActionSheetActionCreatorsDefault.hideActionSheet();
    if (tmp4) {
      ({ channelId, messageId } = source);
      const obj2 = transitionToChannel;
      const isChatLockedOpen = useChatLayout.getChatLayout().isChatLockedOpen;
      const obj4 = { navigationReplace: !isChatLockedOpen };
      obj2.transitionToMessage(channelId, messageId, obj4);
      const tmp6 = !isChatLockedOpen;
    }
    tmp4 = null != ChannelStore.getChannel(source.channelId) && null != source.channelId && null != source.messageId;
  }, items8);
  const items9 = [source];
  callback7 = obj4.useCallback(() => {
    ActionSheetActionCreatorsDefault.hideActionSheet();
    const attachmentId = source.attachmentId;
    if (tmp5) {
      const obj2 = { messageId: null, channelId: null, attachmentId: null };
      ({ messageId: obj3.messageId, channelId: obj3.channelId } = source);
      obj2.attachmentId = attachmentId;
      ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(12573, dependencyMap.paths), closure_12, obj2);
      const tmpResult = ActionSheetActionCreatorsDefault;
    }
    tmp5 = null != attachmentId && null != source.channelId && null != source.messageId;
  }, items9);
  let obj3 = source(shareable[11]);
  canForwardMessage = source(shareable[28]).useCanForwardMessage(stateFromStores);
  if (canForwardMessage) {
    let tmp15 = null != source.attachmentId;
    if (!tmp15) {
      tmp15 = "embed" === source.accessoryType;
    }
    canForwardMessage = tmp15;
  }
  let tmpResult = source(shareable[28]);
  videoSourceType = source(shareable[13]).getVideoSourceType(source);
  const tmpResult3 = source(shareable[13]);
  mobileMediaViewerShareExperimentEnabled = source(shareable[29]).useMobileMediaViewerShareExperimentEnabled(
    "mediaViewerCopyLink",
  );
  if (null != sourceURI) {
    prop = tmp(tmp2[18]).t["S/xNKV"];
  } else if (null != source.videoURI) {
    prop = tmp(tmp2[18]).t.JVuuz3;
  } else {
    prop = tmp(tmp2[18]).t["R3BPH+"];
  }
  const items10 = [
    mobileMediaViewerShareExperimentEnabled,
    disableDownload,
    callback1,
    callback3,
    callback5,
    callback6,
    callback4,
    callback7,
    action,
    callback2,
    sourceURI,
    obscure,
    prop,
    shareable,
    canForwardMessage,
    videoSourceType,
    ,
    ,
  ];
  ({ channelId: arr11[16], messageId: arr11[17], disableDownload: arr11[18] } = source);
  return messageId.useMemo(() => {
    disableDownload = true === disableDownload;
    if (!disableDownload) {
      disableDownload = videoSourceType === MediaSourceUtil.VideoSourceType.WEB_FILE_IFRAME;
    }
    if (!disableDownload) {
      disableDownload = source.disableDownload;
    }
    items = [];
    if (!disableDownload) {
      const obj = { IconComponent: DownloadIcon.DownloadIcon, label: null, action: null };
      const intl = util.intl;
      obj.label = intl.string(prop);
      obj.action = action;
      items.push(obj);
      if (null != sourceURI) {
        const obj2 = { IconComponent: CopyIcon.CopyIcon, label: null, action: null };
        const intl2 = util.intl;
        obj2.label = intl2.string(util.t.tvUqWn);
        obj2.action = callback1;
        items.push(obj2);
      }
    }
    if (canForwardMessage) {
      const obj3 = { IconComponent: ForwardingIconDefault, label: null, action: null };
      const intl3 = util.intl;
      obj3.label = intl3.string(util.t.I3ltXO);
      obj3.action = callback5;
      items.push(obj3);
    }
    let tmp30 = shareable;
    if (shareable) {
      const obj4 = { IconComponent: ShareIcon.ShareIcon, label: null, action: null };
      const intl4 = util.intl;
      obj4.label = intl4.string(util.t.RDE0Sc);
      obj4.action = callback2;
      items.push(obj4);
    }
    if (tmp30) {
      tmp30 = mobileMediaViewerShareExperimentEnabled;
    }
    if (tmp30) {
      const obj5 = { IconComponent: LinkIcon.LinkIcon, label: null, action: null };
      const intl5 = util.intl;
      obj5.label = intl5.string(util.t["92CPQ+"]);
      obj5.action = callback3;
      items.push(obj5);
    }
    const obj6 = { IconComponent: WindowLaunchIcon.WindowLaunchIcon, label: null, action: null };
    const intl6 = util.intl;
    obj6.label = intl6.string(util.t.q5jLJB);
    obj6.action = callback4;
    items.push(obj6);
    if (tmp48) {
      const obj7 = { IconComponent: ChatArrowRightIcon.ChatArrowRightIcon, label: null, action: null };
      const intl7 = util.intl;
      obj7.label = intl7.string(util.t["+TSRGD"]);
      obj7.action = callback6;
      items.push(obj7);
    }
    if (obscure) {
      const obj8 = { IconComponent: ImageWarningIcon.ImageWarningIcon, label: null, action: null };
      const intl8 = util.intl;
      obj8.label = intl8.string(util.t.ZH7P2h);
      obj8.action = callback7;
      items.push(obj8);
    }
    return items;
  }, items10);
}
const Constants = fn(1071);
({ AnalyticsSections: closure_9, GIF_RE_IOS: closure_10, MediaType: closure_11 } = Constants);
let closure_12 = fn(6728).EXPLICIT_MEDIA_FALSE_POSITIVE_ACTION_SHEET_KEY;
const jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/media_viewer/native/components/MediaShareActions.tsx");

export default function MediaShareActionSheet(source) {
  const obj2 = { children: null };
  const arr = useMediaShareActions({
    source: source.source,
    disableDownload: source.disableDownload,
    shareable: source.shareable,
  });
  let obj = { source: source.source, disableDownload: source.disableDownload, shareable: source.shareable };
  obj2.children = jsx(ActionSheetRow.ActionSheetRow.Group, {
    hasIcons: true,
    children: useMediaShareActions({
      source: source.source,
      disableDownload: source.disableDownload,
      shareable: source.shareable,
    }).map((IconComponent, index) => {
      const obj = {
        icon: jsx(ActionSheetRow.ActionSheetRow.Icon, { IconComponent: IconComponent.IconComponent }),
        onPress: null,
        label: null,
      };
      ({ action: obj.onPress, label: obj.label } = IconComponent);
      return jsx(
        ActionSheetRow.ActionSheetRow,
        {
          icon: jsx(ActionSheetRow.ActionSheetRow.Icon, { IconComponent: IconComponent.IconComponent }),
          onPress: null,
          label: null,
        },
        index,
      );
    }),
  });
  return jsx(ActionSheet.ActionSheet, { children: null });
}
export { useMediaShareActions };
