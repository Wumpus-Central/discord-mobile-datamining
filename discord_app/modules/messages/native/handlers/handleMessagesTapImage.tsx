// discord_app/modules/messages/native/handlers/handleMessagesTapImage.tsx
import LinkingDefault from "../../../../lib/native/Linking.tsx";
import MediaSourceUtil from "../../../media_viewer/native/MediaSourceUtil.tsx";
import RelationshipStore from "../../../../stores/RelationshipStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapImage.tsx");

export function handleMessagesTapImage(tapImageData) {
  let flattenSourceResult1;
  let tmp14;
  tapImageData = tapImageData.tapImageData;
  ({ index, type, portal, embedIndex, componentId, componentMediaIndex } = tapImageData);
  ({ message, messageChannel, showContextName } = tapImageData);
  _require = undefined;
  ({ layout, embedId } = tapImageData);
  ({ allowWithinModal, selectedChannelId } = tapImageData);
  if (null != portal) {
    require("MediaModalPortal").markPortalAlive(portal);
    const obj = require("MediaModalPortal");
  }
  if (true === allowWithinModal) {
    if ("attachment" !== type) {
      if ("embed" !== type) {
        if ("embedThumbnail" !== type) {
          if ("sticker" !== type) {
            if ("component" !== type) {
              const _Error = Error;
              const _HermesInternal = HermesInternal;
              const error = new Error("Unsupported thumbnail type: " + type);
              throw error;
            }
          }
        }
      }
    }
    const renderedMessages = require("getRenderedMessages").getRenderedMessages(message);
    ({ sourceMessage, contentMessage } = renderedMessages);
    const attachments = sourceMessage.attachments;
    const found = attachments.filter((item) => !closure_0(9111).isThumbnailAttachment(item));
    if ("attachment" === type) {
      if (index < found.length) {
        const tmp6Result = tmp6(9111);
        if (
          null == tmp6Result.extractMediaFromAttachment(found[index], sourceMessage, index, messageChannel.guild_id)
        ) {
          if (null != tmp9.url) {
            if ("" !== tmp9.url) {
              LinkingDefault.openURL(tmp9.url);
            }
          }
        }
      }
    }
    _require = -1;
    if ("embed" === type) {
      if (null != embedIndex) {
        _require = embedIndex;
        const tmp6Result10 = tmp6(9111);
        const result = tmp6Result10.extractMediaSourcesFromEmbed(
          sourceMessage,
          contentMessage,
          contentMessage.embeds[index],
          index,
          messageChannel.guild_id,
        );
        let found1 = result;
        let tmp19 = tmp6;
        if (_require < result.length) {
          tmp6(9111).setMediaSourcePortal(result[_require], portal);
          found1 = result;
          tmp19 = tmp6;
          const tmp6Result11 = tmp6(9111);
        }
      }
      if (-1 !== _require) {
        const obj4 = {
          disableDownload: tmp40,
          initialSources: found1,
          initialIndex: tmp41,
          originViewOrOriginLayout: layout,
          analyticsSource: "Channel",
          channelId: messageChannel.id,
          contextName: null,
          contextIcon: null,
        };
        let channelName;
        if (showContextName) {
          const tmp19Result = tmp19(6022);
          channelName = tmp19Result.computeChannelName(messageChannel, UserStore, RelationshipStore, false);
        }
        obj4.contextName = channelName;
        let channelIcon;
        if (showContextName) {
          channelIcon = tmp19(6920).getChannelIcon(messageChannel);
          const tmp19Result6 = tmp19(6920);
        }
        obj4.contextIcon = channelIcon;
        let flattenSourceResult = tmp19(9111).flattenSource(found1[_require]);
        let noCarousel;
        if (flattenSourceResult != null) {
          noCarousel = flattenSourceResult.noCarousel;
        }
        if (true !== noCarousel) {
          if (tmp19Result8.getIsMediaViewerChannelMediaEnabled("handleMessagesTapImage")) {
            const result1 = tmp19(12389).openChannelMediaModal(obj4, message, messageChannel);
            const tmp19Result9 = tmp19(12389);
          }
          tmp19Result8 = tmp19(12388);
        }
        const tmp19Result7 = tmp19(9111);
        tmp19(9105).openMediaModal(obj4);
        const tmp19Result10 = tmp19(9105);
      }
    }
    if ("embedThumbnail" === type) {
      let result2;
      if (null != contentMessage.embeds[index]) {
        const tmp6Result12 = tmp6(9111);
        result2 = tmp6Result12.extractThumbnailMediaFromEmbed(
          tmp25,
          sourceMessage,
          contentMessage,
          index,
          messageChannel.guild_id,
        );
      }
      if (null != result2) {
        items = [result2];
        _require = 0;
        tmp6(9111).setMediaSourcePortal(result2, portal);
        found1 = items;
        tmp19 = tmp6;
        const tmp6Result13 = tmp6(9111);
      }
    } else if ("component" === type) {
      if (null == componentId) {
        return null;
      } else {
        const renderedComponents = tmp6(12387).getRenderedComponents(contentMessage, embedId);
        if (null != renderedComponents) {
          if (0 !== renderedComponents.length) {
            const tmp6Result15 = tmp6(9111);
            const result3 = tmp6Result15.extractMediaSourcesFromComponent(
              sourceMessage,
              renderedComponents,
              messageChannel.guild_id,
              tmp6(6346).asComponentId(componentId),
              componentMediaIndex,
            );
            if (null != result3) {
              ({ sources, initialIndex: closure_0 } = result3);
              tmp6(9111).setMediaSourcePortal(sources[_require], portal);
              found1 = sources;
              tmp19 = tmp6;
              const tmp6Result17 = tmp6(9111);
            }
            const tmp6Result16 = tmp6(6346);
          }
        }
        const tmp6Result14 = tmp6(12387);
      }
    } else {
      const result4 = tmp6(9111).extractMediaSourcesFromMessage(sourceMessage, contentMessage, messageChannel.guild_id);
      let num2 = 0;
      found1 = result4;
      tmp19 = tmp6;
      if (0 < result4.length) {
        while (true) {
          tmp14 = _require;
          let obj5 = require("MediaSourceUtil");
          flattenSourceResult1 = obj5.flattenSource(result4[num2]);
          if (null != flattenSourceResult1) {
            if (flattenSourceResult1.accessoryType === type) {
              let mediaIndex = flattenSourceResult1.mediaViewIndex;
              if (mediaIndex == null) {
                mediaIndex = flattenSourceResult1.mediaIndex;
              }
              if (mediaIndex === index) {
                break;
              }
            }
          }
          num2 = num2 + 1;
          found1 = result4;
          tmp19 = tmp14;
        }
        if (flattenSourceResult1.noCarousel) {
          const items1 = [result4[num2]];
          _require = 0;
          tmp14(9111).setMediaSourcePortal(items1[0], portal);
          found1 = items1;
          tmp19 = tmp14;
          const tmp14Result = tmp14(9111);
        } else {
          _require = num2;
          tmp14(9111).setMediaSourcePortal(result4[num2], portal);
          found1 = result4.filter((item, index) => {
            const flattenSourceResult = MediaSourceUtil.flattenSource(item);
            let tmp3 = !tmp2;
            if (!(null != flattenSourceResult && !flattenSourceResult.noCarousel)) {
              tmp3 = closure_0 >= index;
            }
            if (tmp3) {
              closure_0 = closure_0 - 1;
            }
            return null != flattenSourceResult && !flattenSourceResult.noCarousel;
          });
          tmp19 = tmp14;
          const tmp14Result2 = tmp14(9111);
        }
      }
      const tmp6Result18 = tmp6(9111);
    }
    const obj3 = require("getRenderedMessages");
  } else {
    require("isAlertOrActionSheetOpen");
  }
}
