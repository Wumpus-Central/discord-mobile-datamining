// discord_app/modules/messages/native/handlers/handleMessagesTapImage.tsx
import LinkingDefault from "../../../../lib/native/Linking.tsx";
import MediaSourceUtil from "../../../media_viewer/native/MediaSourceUtil.tsx";
import ReferencedMessageStore from "../../../replies/ReferencedMessageStore.tsx";
import RelationshipStore from "../../../../stores/RelationshipStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";

require = fn;
const MessageTypes = fn(1071).MessageTypes;
const size = fn(2);
let result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapImage.tsx");

export function handleMessagesTapImage(tapImageData) {
  let flattenSourceResult1;
  tapImageData = tapImageData.tapImageData;
  ({ index, type, portal, embedIndex, componentId, componentMediaIndex, embedId } = tapImageData);
  ({ message, messageChannel, showContextName } = tapImageData);
  importDefault = undefined;
  ({ allowWithinModal, selectedChannelId } = tapImageData);
  if (null != portal) {
    embedId(8999).markPortalAlive(portal);
    const obj = embedId(8999);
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
    let tmp7 = message;
    if (message.type === MessageTypes.THREAD_STARTER_MESSAGE) {
      tmp7 = message;
      if (null != message.messageReference) {
        const message2 = ReferencedMessageStore.getMessageByReference(message.messageReference).message;
        tmp7 = message;
        if (null != message2) {
          tmp7 = message2;
        }
      }
    }
    const messageReference = tmp7.messageReference;
    let type1;
    if (messageReference != null) {
      type1 = messageReference.type;
    }
    let tmp12 = tmp7;
    if (type1 !== embedId(1094).MessageReferenceTypes.FORWARD) {
      const attachments = tmp7.attachments;
      const found = attachments.filter((item) => !embedId(8996).isThumbnailAttachment(item));
      if ("attachment" === type) {
        if (index < found.length) {
          const tmp10Result = embedId(8996);
          if (null == tmp10Result.extractMediaFromAttachment(found[index], tmp7, index, messageChannel.guild_id)) {
            if (null != tmp15.url) {
              if ("" !== tmp15.url) {
                LinkingDefault.openURL(tmp15.url);
              }
            }
          }
        }
      }
      importDefault = -1;
      if ("embed" === type) {
        if (null != embedIndex) {
          importDefault = embedIndex;
          const tmp10Result9 = embedId(8996);
          const result = tmp10Result9.extractMediaSourcesFromEmbed(
            tmp7,
            tmp12,
            tmp12.embeds[index],
            index,
            messageChannel.guild_id,
          );
          let found2 = result;
          let tmp25 = embedId;
          if (importDefault < result.length) {
            embedId(8996).setMediaSourcePortal(result[importDefault], portal);
            found2 = result;
            tmp25 = embedId;
            const tmp10Result10 = embedId(8996);
          }
        }
        if (-1 !== importDefault) {
          const obj3 = {
            disableDownload: tmp47,
            initialSources: found2,
            initialIndex: tmp48,
            originViewOrOriginLayout: tapImageData.layout,
            analyticsSource: "Channel",
            channelId: messageChannel.id,
            contextName: null,
            contextIcon: null,
          };
          let channelName;
          if (showContextName) {
            const tmp25Result = tmp25(5927);
            channelName = tmp25Result.computeChannelName(messageChannel, UserStore, RelationshipStore, false);
          }
          obj3.contextName = channelName;
          let channelIcon;
          if (showContextName) {
            channelIcon = tmp25(6825).getChannelIcon(messageChannel);
            const tmp25Result6 = tmp25(6825);
          }
          obj3.contextIcon = channelIcon;
          let flattenSourceResult = tmp25(8996).flattenSource(found2[importDefault]);
          let noCarousel;
          if (flattenSourceResult != null) {
            noCarousel = flattenSourceResult.noCarousel;
          }
          if (true !== noCarousel) {
            if (tmp25Result8.getIsMediaViewerChannelMediaEnabled("handleMessagesTapImage")) {
              const result1 = tmp25(12026).openChannelMediaModal(obj3, message, messageChannel);
              const tmp25Result9 = tmp25(12026);
            }
            tmp25Result8 = tmp25(12025);
          }
          const tmp25Result7 = tmp25(8996);
          tmp25(8990).openMediaModal(obj3);
          const tmp25Result10 = tmp25(8990);
        }
      }
      if ("embedThumbnail" === type) {
        let result2;
        if (null != tmp12.embeds[index]) {
          const tmp10Result11 = embedId(8996);
          result2 = tmp10Result11.extractThumbnailMediaFromEmbed(tmp32, tmp7, tmp12, index, messageChannel.guild_id);
        }
        if (null != result2) {
          items = [result2];
          importDefault = 0;
          embedId(8996).setMediaSourcePortal(result2, portal);
          found2 = items;
          tmp25 = embedId;
          const tmp10Result12 = embedId(8996);
        }
      } else if ("component" === type) {
        if (null == componentId) {
          return null;
        } else {
          if (null != embedId) {
            if ("" !== embedId) {
              const embeds = tmp12.embeds;
              const found1 = embeds.find((id) => id.id === embedId);
              if (found1 != null) {
                let components = found1.components;
              }
            }
            if (null != components) {
              if (0 !== components.length) {
                const tmp10Result13 = embedId(8996);
                const result3 = tmp10Result13.extractMediaSourcesFromComponent(
                  tmp7,
                  components,
                  messageChannel.guild_id,
                  embedId(6251).asComponentId(componentId),
                  componentMediaIndex,
                );
                if (null != result3) {
                  ({ sources, initialIndex: closure_1 } = result3);
                  embedId(8996).setMediaSourcePortal(sources[importDefault], portal);
                  found2 = sources;
                  tmp25 = embedId;
                  const tmp10Result15 = embedId(8996);
                }
                const tmp10Result14 = embedId(6251);
              }
            }
          }
          components = tmp12.components;
        }
      } else {
        const result4 = embedId(8996).extractMediaSourcesFromMessage(tmp7, tmp12, messageChannel.guild_id);
        let num2 = 0;
        found2 = result4;
        tmp25 = embedId;
        if (0 < result4.length) {
          while (true) {
            let obj4 = embedId(8996);
            flattenSourceResult1 = obj4.flattenSource(result4[num2]);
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
            found2 = result4;
            tmp25 = embedId;
          }
          if (flattenSourceResult1.noCarousel) {
            const items1 = [result4[num2]];
            importDefault = 0;
            embedId(8996).setMediaSourcePortal(items1[0], portal);
            found2 = items1;
            tmp25 = embedId;
            const tmp20Result = embedId(8996);
          } else {
            importDefault = num2;
            embedId(8996).setMediaSourcePortal(result4[num2], portal);
            found2 = result4.filter((item, index) => {
              const flattenSourceResult = MediaSourceUtil.flattenSource(item);
              let tmp3 = !tmp2;
              if (!(null != flattenSourceResult && !flattenSourceResult.noCarousel)) {
                tmp3 = closure_1 >= index;
              }
              if (tmp3) {
                closure_1 = closure_1 - 1;
              }
              return null != flattenSourceResult && !flattenSourceResult.noCarousel;
            });
            tmp25 = embedId;
            const tmp20Result2 = embedId(8996);
          }
        }
        const tmp10Result16 = embedId(8996);
      }
    } else {
      const first = tmp7.messageSnapshots[0];
      let message1;
      if (first != null) {
        message1 = first.message;
      }
      tmp12 = message1;
    }
  } else {
    embedId(12022);
  }
}
