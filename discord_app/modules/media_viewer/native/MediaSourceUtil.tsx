// discord_app/modules/media_viewer/native/MediaSourceUtil.tsx
import ConstantsIOS from "../../../ConstantsIOS.tsx";
import util from "../../../intl/index.native.tsx";
import URLUtilsDefault from "../../../utils/URLUtils.tsx";
import FlagUtils from "../../../../discord_common/js/shared/utils/FlagUtils.tsx";
import NativeMediaManagerModuleDefault from "../../../../discord_common/js/packages/rtn-codegen/js/NativeMediaManagerModule.tsx";
import MediaAnimationUtils from "../../media/MediaAnimationUtils.tsx";
import utils_ImageUtilsDefault from "../../../utils/native/ImageUtils.tsx";
import Server from "../../../flow/Server.tsx";
import actions_AlertActionCreatorsDefault from "../../../actions/native/AlertActionCreators.tsx";
import MediaFormatTesters from "../../messages/MediaFormatTesters.tsx";
import SpoilerChannelUtils from "../../spoiler_channels/SpoilerChannelUtils.tsx";
import ToastUtils from "../../toast/native/ToastUtils.tsx";
import InteractionComponentUtils from "../../interaction_components/InteractionComponentUtils.tsx";
import MediaTypes from "../../media/MediaTypes.tsx";
import EmbedUtils from "../../../utils/EmbedUtils.tsx";
import renderer_EmbedUtils from "../../messages/native/renderer/EmbedUtils.tsx";
import renderMessageMarkupDefault from "../../messages/renderMessageMarkup.tsx";
import ObscuredMediaUtils from "../../explicit_media_redaction/ObscuredMediaUtils.tsx";
import ExplicitMediaRedactionModels from "../../explicit_media_redaction/ExplicitMediaRedactionModels.tsx";
import transformMessageComponents from "../../messages/native/renderer/transformMessageComponents.tsx";
import RowGeneratorTypes from "../../messages/native/renderer/RowGeneratorTypes.tsx";
import MediaViewerAnalyticsManager from "../MediaViewerAnalyticsManager.tsx";
import getDisplayFilenameDefault from "../../messages/getDisplayFilename.tsx";
import useStateFromSharedValueDefault from "../../reanimated/native/useStateFromSharedValue.tsx";
import MediaModalPortal from "components/renderers/MediaModalPortal.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../stores/ChannelStore.tsx";

const require = globalThis.__r;

require = fn;
function isValidImageAttachment(filename) {
  if (null == filename) {
    return false;
  } else {
    ({ height, width } = filename);
    let tmp = MediaFormatTesters.isImageFile(filename.filename) && null != height;
    if (tmp) {
      tmp = height > 0;
    }
    if (tmp) {
      tmp = null != width;
    }
    if (tmp) {
      tmp = width > 0;
    }
    if (tmp) {
      let tmp2 = null != filename;
      if (tmp2) {
        let hasFlagResult = null != filename.flags;
        if (hasFlagResult) {
          hasFlagResult = FlagUtils.hasFlag(filename.flags, MessageAttachmentFlags.IS_THUMBNAIL);
          const tmp5Result = FlagUtils;
        }
        tmp2 = hasFlagResult;
      }
      tmp = !tmp2;
    }
    return tmp;
  }
}
function extractMediaFromAttachment(found, message2, mediaIndex, guildIdFromSearchContext, mediaViewIndex) {
  if (null != found.width) {
    if (found.width > 0) {
      if (null != found.height) {
        if (found.height > 0) {
          const enabledHarmTypesForMessage = ObscuredMediaUtils.getEnabledHarmTypesForMessage(message2);
          const obj2 = { type: ExplicitMediaRedactionModels.ObscuredMediaTypes.Attachment, media: found };
          const result = ObscuredMediaUtils.isMediaObscuredForHarmTypes(obj2, enabledHarmTypesForMessage);
          const isVideoFileResult = MediaFormatTesters.isVideoFile(found.filename);
          let num = found.flags;
          if (num == null) {
            num = 0;
          }
          const hasFlagResult = FlagUtils.hasFlag(num, MessageAttachmentFlags.IS_ANIMATED);
          if (null != found.proxy_url) {
            if ("" !== found.proxy_url) {
              let url = found.proxy_url;
            }
            const obj = utils_ImageUtilsDefault;
            ({ width, height } = found);
            let str2;
            if (isVideoFileResult) {
              str2 = "png";
            }
            const obj4 = { animated: !isVideoFileResult, srcIsAnimated: hasFlagResult };
            const mobileOptimizedSrc = obj.getMobileOptimizedSrc(url, width, height, str2, obj4);
            if (isVideoFileResult) {
              const size = {
                uri: mobileOptimizedSrc,
                messageId: message2.id,
                guildId: guildIdFromSearchContext,
                channelId: message2.channel_id,
                videoURI: url,
                filename: getDisplayFilenameDefault(found),
                mediaIndex,
                width: null,
                height: null,
                sourceURI: null,
                contentType: null,
                description: null,
                accessoryType: "attachment",
                spoiler: null,
                flags: null,
                obscure: null,
                placeholder: null,
                contentScanVersion: null,
                mediaViewIndex: null,
                attachmentId: null,
                shareURI: null,
              };
              ({ width: obj8.width, height: obj8.height } = found);
              size.sourceURI = url;
              ({ content_type: obj8.contentType, description: obj8.description } = found);
              let num3 = found.flags;
              if (num3 == null) {
                num3 = 0;
              }
              let hasFlagResult1 = FlagUtils.hasFlag(num3, MessageAttachmentFlags.IS_SPOILER);
              if (!hasFlagResult1) {
                hasFlagResult1 = SpoilerChannelUtils.isChannelSpoilerGated(
                  ChannelStore.getChannel(message2.channel_id),
                );
                const tmp27Result5 = SpoilerChannelUtils;
              }
              size.spoiler = hasFlagResult1;
              size.flags = found.flags;
              size.obscure = result;
              ({ placeholder: obj8.placeholder, content_scan_version: obj8.contentScanVersion } = found);
              size.mediaViewIndex = mediaViewIndex;
              size.attachmentId = found.id;
              size.shareURI = url;
              return size;
            } else {
              const size1 = {
                uri: mobileOptimizedSrc,
                messageId: message2.id,
                guildId: guildIdFromSearchContext,
                channelId: message2.channel_id,
                filename: getDisplayFilenameDefault(found),
                mediaIndex,
                width: null,
                height: null,
                sourceURI: null,
                contentType: null,
                description: null,
                accessoryType: "attachment",
                spoiler: null,
                flags: null,
                obscure: null,
                placeholder: null,
                contentScanVersion: null,
                mediaViewIndex: null,
                attachmentId: null,
                shareURI: null,
              };
              ({
                width: obj3.width,
                height: obj3.height,
                url: obj3.sourceURI,
                content_type: obj3.contentType,
                description: obj3.description,
              } = found);
              let num2 = found.flags;
              if (num2 == null) {
                num2 = 0;
              }
              let hasFlagResult2 = FlagUtils.hasFlag(num2, MessageAttachmentFlags.IS_SPOILER);
              if (!hasFlagResult2) {
                hasFlagResult2 = SpoilerChannelUtils.isChannelSpoilerGated(
                  ChannelStore.getChannel(message2.channel_id),
                );
                const tmp27Result7 = SpoilerChannelUtils;
              }
              size1.spoiler = hasFlagResult2;
              size1.flags = found.flags;
              size1.obscure = result;
              ({ placeholder: obj3.placeholder, content_scan_version: obj3.contentScanVersion } = found);
              size1.mediaViewIndex = mediaViewIndex;
              ({ id: obj3.attachmentId, url: obj3.shareURI } = found);
              const tmp27Result8 = MediaAnimationUtils;
              const animatedMediaUrl = tmp27Result8.getAnimatedMediaUrl(
                url,
                getDisplayFilenameDefault(found),
                hasFlagResult,
                true,
              );
              const obj5 = {};
              const merged = Object.assign(size1);
              obj5.uri = animatedMediaUrl;
              let tmp23 = obj5;
              if (animatedMediaUrl !== mobileOptimizedSrc) {
                items = [size1, obj5];
                tmp23 = items;
              }
              return tmp23;
            }
          }
          url = found.url;
        }
      }
    }
  }
}
function extractMediaFromEmbed(image, id, contentMessage, mediaIndex, guildIdFromSearchContext) {
  let thumbnail = image.image;
  if (thumbnail == null) {
    thumbnail = image.video;
  }
  if (thumbnail == null) {
    thumbnail = image.thumbnail;
  }
  if (null != thumbnail) {
    let tmp13;
    if (null != image.video) {
      ({ proxyURL, url, srcIsAnimated } = image.video);
      let animatedMediaUrl = url;
      if (null != proxyURL) {
        animatedMediaUrl = url;
        if ("" !== proxyURL) {
          const obj = MediaAnimationUtils;
          const _URL = URL;
          const uRL = new URL(proxyURL);
          animatedMediaUrl = obj.getAnimatedMediaUrl(proxyURL, uRL.pathname, srcIsAnimated, true);
        }
      }
      tmp13 = animatedMediaUrl;
    }
    ({ proxyURL: proxyURL2, url: url2, srcIsAnimated: srcIsAnimated2 } = thumbnail);
    let animatedMediaUrl1 = url2;
    if (null != proxyURL2) {
      animatedMediaUrl1 = url2;
      if ("" !== proxyURL2) {
        const obj2 = MediaAnimationUtils;
        const _URL2 = URL;
        const uRL1 = new URL(proxyURL2);
        animatedMediaUrl1 = obj2.getAnimatedMediaUrl(proxyURL2, uRL1.pathname, srcIsAnimated2, true);
      }
    }
    if (null != image.contentScanVersion) {
      let content_scan_version = image.contentScanVersion;
    } else if (null != image.content_scan_version) {
      content_scan_version = image.content_scan_version;
    }
    const mobileOptimizedSrc = utils_ImageUtilsDefault.getMobileOptimizedSrc(
      animatedMediaUrl1,
      thumbnail.width,
      thumbnail.height,
    );
    const obj4 = { contentMessage };
    const hasSpoilerEmbeds = renderMessageMarkupDefault(id, obj4).hasSpoilerEmbeds;
    const enabledHarmTypesForMessage = ObscuredMediaUtils.getEnabledHarmTypesForMessage(id);
    const obj7 = { type: ExplicitMediaRedactionModels.ObscuredMediaTypes.Embed, media: image };
    const result = ObscuredMediaUtils.isMediaObscuredForHarmTypes(obj7, enabledHarmTypesForMessage);
    if ("title" in image) {
      let rawTitle = image.title;
    } else if ("rawTitle" in image) {
      rawTitle = image.rawTitle;
    }
    const obj8 = {};
    const merged = Object.assign(image);
    obj8.rawTitle = rawTitle;
    const isEmbedInlineResult = EmbedUtils.isEmbedInline(obj8);
    const tmp31Result = EmbedUtils;
    const provider = image.provider;
    let name;
    if (provider != null) {
      name = provider.name;
    }
    const video = image.video;
    let url1;
    if (video != null) {
      url1 = video.url;
    }
    const effectiveVideoProvider = EmbedUtils.getEffectiveVideoProvider(name, url1);
    const tmp31Result5 = EmbedUtils;
    let isWebviewVideoResult = renderer_EmbedUtils.isWebviewVideo(image);
    if (null != tmp13) {
      if (!isWebviewVideoResult) {
        const size = {
          uri: mobileOptimizedSrc,
          messageId: id.id,
          guildId: guildIdFromSearchContext,
          channelId: id.channel_id,
          mediaIndex,
          videoURI: tmp13,
          embedURI: image.url,
          width: null,
          height: null,
          isGIFV: null,
          sourceURI: null,
          embedProviderName: null,
          accessoryType: "embed",
          noCarousel: null,
          spoiler: null,
          flags: null,
          contentScanVersion: null,
          contentType: null,
          obscure: null,
          thumbnail: null,
          shareURI: null,
        };
        ({ width: obj12.width, height: obj12.height } = thumbnail);
        size.isGIFV = "gifv" === image.type;
        size.sourceURI = thumbnail.url;
        const provider2 = image.provider;
        let name1;
        if (provider2 != null) {
          name1 = provider2.name;
        }
        size.embedProviderName = name1;
        size.noCarousel = !isEmbedInlineResult;
        size.spoiler = hasSpoilerEmbeds;
        size.flags = image.flags;
        size.contentScanVersion = content_scan_version;
        if ("contentType" in thumbnail) {
          let contentType = thumbnail.contentType;
        } else if ("content_type" in thumbnail) {
          const content_type = thumbnail.content_type;
          contentType = content_type;
        }
        size.contentType = contentType;
        size.obscure = result;
        let tmp45;
        if (null != image.thumbnail) {
          const size1 = { width: image.thumbnail.width, height: image.thumbnail.height, uri: image.thumbnail.url };
          tmp45 = size1;
        }
        size.thumbnail = tmp45;
        size.shareURI = image.url;
        return size;
      }
    }
    if ("video" !== image.type) {
      const obj9 = {
        embed: image,
        media: thumbnail,
        message: id,
        embedIndex: mediaIndex,
        guildId: guildIdFromSearchContext,
        spoiler: hasSpoilerEmbeds,
        obscure: result,
        noCarousel: !isEmbedInlineResult,
      };
      return getEmbedImageMediaSources(obj9);
    }
    items = [];
    if (null == image.thumbnail) {
      if (isWebviewVideoResult) {
        isWebviewVideoResult = null != image.video;
      }
      if (isWebviewVideoResult) {
        const size2 = {
          uri: mobileOptimizedSrc,
          guildId: guildIdFromSearchContext,
          spoiler: hasSpoilerEmbeds,
          flags: image.flags,
          obscure: result,
          contentScanVersion: content_scan_version,
          contentType: null,
          sourceURI: null,
          messageId: null,
          noCarousel: null,
          mediaIndex: null,
          accessoryType: "embed",
          width: null,
          height: null,
          channelId: null,
          embedURI: null,
          embedProviderName: null,
          disableDownload: true,
          shareURI: null,
        };
        const video2 = image.video;
        if ("contentType" in video2) {
          let contentType3 = video2.contentType;
        } else if ("content_type" in video2) {
          const content_type3 = video2.content_type;
          contentType3 = content_type3;
        }
        size2.contentType = contentType3;
        size2.sourceURI = image.url;
        size2.messageId = id.id;
        size2.noCarousel = !isEmbedInlineResult;
        size2.mediaIndex = mediaIndex;
        size2.width = image.video.width;
        size2.height = image.video.height;
        size2.channelId = id.channel_id;
        ({ proxyURL: proxyURL3, url: url3, srcIsAnimated: srcIsAnimated3 } = image.video);
        let animatedMediaUrl2 = url3;
        if (null != proxyURL3) {
          animatedMediaUrl2 = url3;
          if ("" !== proxyURL3) {
            const tmp31Result7 = MediaAnimationUtils;
            const _URL4 = URL;
            const uRL2 = new URL(proxyURL3);
            animatedMediaUrl2 = tmp31Result7.getAnimatedMediaUrl(proxyURL3, uRL2.pathname, srcIsAnimated3, true);
          }
        }
        size2.embedURI = animatedMediaUrl2;
        size2.embedProviderName = effectiveVideoProvider;
        size2.shareURI = image.url;
        items.push(size2);
      }
      if (0 !== items.length) {
        if (1 === items.length) {
          let first = items[0];
        } else if (2 === items.length) {
          const items1 = [,];
          [arr2[0], arr2[1]] = items;
          first = items1;
        }
        return first;
      }
    } else {
      ({ proxyURL: proxyURL4, url: url4, srcIsAnimated: srcIsAnimated4 } = image.thumbnail);
      let animatedMediaUrl3 = url4;
      if (null != proxyURL4) {
        animatedMediaUrl3 = url4;
        if ("" !== proxyURL4) {
          const tmp31Result8 = MediaAnimationUtils;
          const _URL3 = URL;
          const uRL3 = new URL(proxyURL4);
          animatedMediaUrl3 = tmp31Result8.getAnimatedMediaUrl(proxyURL4, uRL3.pathname, srcIsAnimated4, true);
        }
      }
      let size3 = {
        uri: utils_ImageUtilsDefault.getMobileOptimizedSrc(
          animatedMediaUrl3,
          image.thumbnail.width,
          image.thumbnail.height,
        ),
        guildId: guildIdFromSearchContext,
        spoiler: hasSpoilerEmbeds,
        flags: image.flags,
        obscure: result,
        contentScanVersion: content_scan_version,
        contentType: null,
        messageId: null,
        noCarousel: null,
        mediaIndex: null,
        accessoryType: "embed",
        channelId: null,
        sourceURI: null,
        width: null,
        height: null,
        shareURI: null,
      };
      const thumbnail2 = image.thumbnail;
      if ("contentType" in thumbnail2) {
        let contentType2 = thumbnail2.contentType;
      } else if ("content_type" in thumbnail2) {
        const content_type2 = thumbnail2.content_type;
        contentType2 = content_type2;
      }
      size3.contentType = contentType2;
      size3.messageId = id.id;
      size3.noCarousel = !isEmbedInlineResult;
      size3.mediaIndex = mediaIndex;
      size3.channelId = id.channel_id;
      size3.sourceURI = image.thumbnail.url;
      size3.width = image.thumbnail.width;
      size3.height = image.thumbnail.height;
      size3.shareURI = image.thumbnail.url;
      size3 = items.push(size3);
      const tmp28Result = utils_ImageUtilsDefault;
    }
    const tmp31Result6 = renderer_EmbedUtils;
  }
}
function getEmbedImageMediaSources(arg0) {
  ({ embed, media, message } = arg0);
  ({ proxyURL, url, srcIsAnimated } = media);
  let animatedMediaUrl = url;
  ({ embedIndex, guildId, spoiler, obscure, noCarousel } = arg0);
  if (null != proxyURL) {
    animatedMediaUrl = url;
    if ("" !== proxyURL) {
      const obj = MediaAnimationUtils;
      const _URL = URL;
      const uRL = new URL(proxyURL);
      animatedMediaUrl = obj.getAnimatedMediaUrl(proxyURL, uRL.pathname, srcIsAnimated, true);
    }
  }
  const mobileOptimizedSrc = utils_ImageUtilsDefault.getMobileOptimizedSrc(animatedMediaUrl, media.width, media.height);
  const size = {
    uri: mobileOptimizedSrc,
    messageId: message.id,
    guildId,
    channelId: message.channel_id,
    mediaIndex: embedIndex,
    width: media.width,
    height: media.height,
    sourceURI: media.url,
    accessoryType: "embed",
    noCarousel,
    spoiler,
    flags: embed.flags,
    obscure,
    contentScanVersion: null,
    contentType: null,
    shareURI: null,
  };
  if (null != embed.contentScanVersion) {
    let content_scan_version = embed.contentScanVersion;
  } else if (null != embed.content_scan_version) {
    content_scan_version = embed.content_scan_version;
  }
  size.contentScanVersion = content_scan_version;
  if ("contentType" in media) {
    let contentType = media.contentType;
  } else if ("content_type" in media) {
    const content_type = media.content_type;
    contentType = content_type;
  }
  size.contentType = contentType;
  size.shareURI = media.url;
  const obj3 = {};
  const merged = Object.assign(size);
  obj3.uri = animatedMediaUrl;
  let tmp15 = obj3;
  if (animatedMediaUrl !== mobileOptimizedSrc) {
    items = [size, obj3];
    tmp15 = items;
  }
  return tmp15;
}
function toMediaSourceFromUnfurledMedia(id, guildId, media, description, spoiler) {
  const unfurledMediaItemType = transformMessageComponents.getUnfurledMediaItemType(media);
  if (unfurledMediaItemType === RowGeneratorTypes.MediaGalleryItemType.VISUAL_PLACEHOLDER) {
    return null;
  } else {
    const hasFlagResult = FlagUtils.hasFlag(media.flags, MediaTypes.UnfurledMediaItemFlags.IS_ANIMATED);
    const obj12 = utils_ImageUtilsDefault;
    ({ proxyUrl, width } = media);
    if (width == null) {
      width = 0;
    }
    let num = media.height;
    if (num == null) {
      num = 0;
    }
    const tmp4 = unfurledMediaItemType === RowGeneratorTypes.MediaGalleryItemType.VIDEO;
    let str;
    if (tmp4) {
      str = "png";
    }
    const obj2 = { animated: !tmp4, srcIsAnimated: hasFlagResult };
    const mobileOptimizedSrc = obj12.getMobileOptimizedSrc(proxyUrl, width, num, str, obj2);
    const contentScanMetadata = media.contentScanMetadata;
    let version;
    if (contentScanMetadata != null) {
      version = contentScanMetadata.version;
    }
    const tmpResult = FlagUtils;
    const enabledHarmTypesForMessage = ObscuredMediaUtils.getEnabledHarmTypesForMessage(id);
    const tmpResult4 = ObscuredMediaUtils;
    const obj3 = { type: ExplicitMediaRedactionModels.ObscuredMediaTypes.GenericMedia, media };
    const size = {
      messageId: id.id,
      guildId,
      channelId: id.channel_id,
      uri: mobileOptimizedSrc,
      sourceURI: null,
      width: null,
      height: null,
      contentType: null,
      description: null,
      spoiler: null,
      obscure: null,
      contentScanVersion: null,
      accessoryType: "component",
      mediaIndex: 0,
      shareURI: null,
    };
    ({ url: obj6.sourceURI, width: width2 } = media);
    const result = ObscuredMediaUtils.isMediaObscuredForHarmTypes(obj3, enabledHarmTypesForMessage);
    if (width2 == null) {
      width2 = 0;
    }
    size.width = width2;
    let num2 = media.height;
    if (num2 == null) {
      num2 = 0;
    }
    size.height = num2;
    size.contentType = media.contentType;
    size.description = description;
    size.spoiler = spoiler;
    size.obscure = result;
    size.contentScanVersion = version;
    size.shareURI = media.url;
    if (tmp4) {
      const obj4 = {};
      const merged = Object.assign(size);
      obj4.videoURI = media.proxyUrl;
      return obj4;
    } else {
      const tmpResult6 = MediaAnimationUtils;
      const animatedMediaUrl = tmpResult6.getAnimatedMediaUrl(media.proxyUrl, media.proxyUrl, hasFlagResult, false);
      const obj5 = {};
      const merged1 = Object.assign(size);
      obj5.uri = animatedMediaUrl;
      let tmp25 = obj5;
      if (animatedMediaUrl !== mobileOptimizedSrc) {
        const obj7 = {};
        const merged2 = Object.assign(size);
        items = [obj7, obj5];
        tmp25 = items;
      }
      return tmp25;
    }
    const tmpResult5 = ObscuredMediaUtils;
  }
}
function handleDownloadError() {
  const obj2 = { title: null, body: null, isDismissable: true };
  const intl = util.intl;
  obj2.title = intl.string(util.t.cV3alD);
  const intl2 = util.intl;
  obj2.body = intl2.string(util.t.r4Zjzv);
  actions_AlertActionCreatorsDefault.show(obj2);
}
const MessageAttachmentFlags = fn(1071).MessageAttachmentFlags;
const VideoSourceType = {
  PORTAL: 0,
  [0]: "PORTAL",
  TIKTOK_IFRAME: 1,
  [1]: "TIKTOK_IFRAME",
  WEB_FILE_IFRAME: 2,
  [2]: "WEB_FILE_IFRAME",
  DEFAULT: 3,
  [3]: "DEFAULT",
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/media_viewer/native/MediaSourceUtil.tsx");

export function flattenSource(sources, arg1) {
  if (!Array.isArray(sources)) {
    return sources;
  } else if (arg1) {
    let first = sources[sources.length - 1];
  } else {
    first = sources[0];
  }
}
export { isValidImageAttachment };
export function isValidVideoAttachment(filename) {
  let tmp = null != filename;
  if (tmp) {
    let isVideoFileResult = null != filename;
    if (isVideoFileResult) {
      isVideoFileResult = MediaFormatTesters.isVideoFile(filename.filename);
    }
    if (isVideoFileResult) {
      isVideoFileResult = null != filename.proxy_url;
    }
    tmp = isVideoFileResult;
  }
  return tmp;
}
export function isValidImageEmbed(image) {
  return null != image.image || null != image.thumbnail;
}
export function isValidVideoEmbed(video) {
  return null != video.video;
}
export function isThumbnailAttachment(flags) {
  let tmp = null != flags;
  if (tmp) {
    let hasFlagResult = null != flags.flags;
    if (hasFlagResult) {
      hasFlagResult = FlagUtils.hasFlag(flags.flags, MessageAttachmentFlags.IS_THUMBNAIL);
    }
    tmp = hasFlagResult;
  }
  return tmp;
}
export function getAttachmentUrl(proxy_url) {
  if (null != proxy_url.proxy_url) {
    if ("" !== proxy_url.proxy_url) {
      let url = proxy_url.proxy_url;
    }
    return url;
  }
  url = proxy_url.url;
}
export { extractMediaFromAttachment };
export function getEmbedUrl(arg0) {
  ({ proxyURL, url, srcIsAnimated } = arg0);
  let animatedMediaUrl = url;
  if (null != proxyURL) {
    animatedMediaUrl = url;
    if ("" !== proxyURL) {
      const obj = MediaAnimationUtils;
      const _URL = URL;
      const uRL = new URL(proxyURL);
      animatedMediaUrl = obj.getAnimatedMediaUrl(proxyURL, uRL.pathname, srcIsAnimated, true);
    }
  }
  return animatedMediaUrl;
}
export function getEmbedMedia(image) {
  let thumbnail = image.image;
  if (thumbnail == null) {
    thumbnail = image.video;
  }
  if (thumbnail == null) {
    thumbnail = image.thumbnail;
  }
  return thumbnail;
}
export { extractMediaFromEmbed };
export function extractThumbnailMediaFromEmbed(thumbnail, message2, message1, embedIndex, guild_id) {
  thumbnail = thumbnail.thumbnail;
  if (null != thumbnail) {
    const obj = {
      embed: thumbnail,
      media: thumbnail,
      message: message2,
      embedIndex,
      guildId: guild_id,
      spoiler: null,
      obscure: null,
      noCarousel: true,
    };
    const obj2 = { contentMessage: message1 };
    obj.spoiler = renderMessageMarkupDefault(message2, obj2).hasSpoilerEmbeds;
    const obj4 = { type: ExplicitMediaRedactionModels.ObscuredMediaTypes.Embed, media: thumbnail };
    const obj3 = ObscuredMediaUtils;
    obj.obscure = obj3.isMediaObscuredForHarmTypes(obj4, ObscuredMediaUtils.getEnabledHarmTypesForMessage(message2));
    return getEmbedImageMediaSources(obj);
  }
}
export function extractMediaFromMessageComponents(getContentMessage, contentMessage, getContentMessage) {
  if (0 === contentMessage.components.length) {
    return [];
  } else {
    const items1 = [];
    const items2 = [];
    HermesBuiltin.arraySpread(InteractionComponentUtils.flattenComponents(contentMessage.components).values(), 0);
    const iter = items2[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp4 = nextResult;
      let type = nextResult.type;
      if (Server.ComponentType.MEDIA_GALLERY === type) {
        items = tmp4.items;
        for (const item10029 of items) {
          let tmp16 = toMediaSourceFromUnfurledMedia(
            arg0,
            arg2,
            item10029.media,
            item10029.description,
            item10029.spoiler,
          );
          if (null != tmp16) {
            let obj = { sources: null, unfurledMediaItem: null };
            obj.sources = tmp17;
            obj.unfurledMediaItem = item10029.media;
            let arr = items1.push(obj);
          }
          continue;
        }
      } else if (Server.ComponentType.THUMBNAIL === type) {
        let tmp35 = toMediaSourceFromUnfurledMedia(
          getContentMessage,
          getContentMessage,
          tmp4.media,
          tmp4.description,
          tmp4.spoiler,
        );
        if (null != tmp35) {
          let obj3 = { sources: null, unfurledMediaItem: null };
          obj3.sources = tmp36;
          obj3.unfurledMediaItem = tmp4.media;
          let arr2 = items1.push(obj3);
        }
      }
      continue;
    }
    return items1;
  }
}
export function extractMediaSourcesFromEmbed(message2, message1, images, index, guild_id) {
  importDefault = images;
  dependencyMap = index;
  const guildId = guild_id;
  const hasSpoilerEmbeds = renderMessageMarkupDefault(message2, { contentMessage: message1 }).hasSpoilerEmbeds;
  images = images.images;
  if (images == null) {
    items = [images.image];
    images = items;
  }
  return images.map((width) => {
    ({ proxyURL, url, srcIsAnimated } = width);
    let animatedMediaUrl = url;
    if (null != proxyURL) {
      animatedMediaUrl = url;
      if ("" !== proxyURL) {
        const obj = MediaAnimationUtils;
        const _URL = URL;
        const uRL = new URL(proxyURL);
        animatedMediaUrl = obj.getAnimatedMediaUrl(proxyURL, uRL.pathname, srcIsAnimated, true);
      }
    }
    const mobileOptimizedSrc = utils_ImageUtilsDefault.getMobileOptimizedSrc(
      animatedMediaUrl,
      width.width,
      width.height,
    );
    if (null != images.contentScanVersion) {
      let content_scan_version = images.contentScanVersion;
    } else if (null != images.content_scan_version) {
      content_scan_version = images.content_scan_version;
    }
    const enabledHarmTypesForMessage = ObscuredMediaUtils.getEnabledHarmTypesForMessage(message2);
    const obj4 = ObscuredMediaUtils;
    const tmp17 =
      obj4.getMediaObscuredReasonFromBitmask(
        { type: ExplicitMediaRedactionModels.ObscuredMediaTypes.Embed, media: images },
        enabledHarmTypesForMessage,
      ).length > 0;
    const size = {
      uri: mobileOptimizedSrc,
      messageId: message2.id,
      guildId,
      channelId: message2.channel_id,
      mediaIndex,
      width: width.width,
      height: width.height,
      sourceURI: width.url,
      accessoryType: "embed",
      noCarousel: false,
      spoiler: hasSpoilerEmbeds,
      flags: images.flags,
      obscure: tmp17,
      contentScanVersion: content_scan_version,
      contentType: width.contentType,
      shareURI: width.url,
    };
    items = [
      size,
      {
        uri: animatedMediaUrl,
        messageId: message2.id,
        guildId,
        channelId: message2.channel_id,
        mediaIndex,
        width: width.width,
        height: width.height,
        sourceURI: width.url,
        accessoryType: "embed",
        noCarousel: false,
        spoiler: hasSpoilerEmbeds,
        contentType: width.contentType,
        flags: images.flags,
        obscure: tmp17,
        contentScanVersion: content_scan_version,
        shareURI: width.url,
      },
    ];
    return items;
  });
}
export function extractMediaSourcesFromComponent(message2, components, guild_id, tmp10Result14, componentMediaIndex) {
  _require = message2;
  closure_1 = guild_id;
  const obj = require("InteractionComponentUtils");
  value = require("InteractionComponentUtils").flattenComponents(components).get(tmp10Result14);
  if (null == value) {
    return null;
  } else {
    const type = value.type;
    if (tmp(2121).ComponentType.MEDIA_GALLERY === type) {
      let num2 = 0;
      if (null != componentMediaIndex) {
        num2 = 0;
        if (componentMediaIndex <= value.items.length) {
          num2 = componentMediaIndex;
        }
      }
      dependencyMap = num2;
      items = value.items;
      const mapped = items.map((media, index) => {
        let tmp = toMediaSourceFromUnfurledMedia(closure_0, closure_1, media.media, media.description, media.spoiler);
        if (null == tmp) {
          tmp = null;
          if (index < closure_2) {
            closure_2 = closure_2 - 1;
            tmp = null;
          }
        }
        return tmp;
      });
      const obj2 = { initialIndex: dependencyMap, sources: mapped.filter(tmp(1256).isNotNullish) };
      return obj2;
    } else if (tmp(2121).ComponentType.THUMBNAIL === type) {
      const tmp7 = toMediaSourceFromUnfurledMedia(message2, guild_id, value.media, value.description, value.spoiler);
      let tmp8 = null;
      if (null != tmp7) {
        const obj3 = { initialIndex: 0, sources: null };
        const items1 = [tmp7];
        obj3.sources = items1;
        tmp8 = obj3;
      }
      return tmp8;
    } else {
      return null;
    }
  }
  const flattenComponentsResult = require("InteractionComponentUtils").flattenComponents(components);
}
export function extractMediaSourcesFromMessage(message, message2, guild_id, GRAVITY_VALID_EMBED_TYPES) {
  items = [];
  let num = 0;
  let num2 = 0;
  if (0 < message2.attachments.length) {
    do {
      let tmp = message2.attachments[num];
      if (isValidImageAttachment(tmp)) {
        let tmp15 = extractMediaFromAttachment(tmp, message, tmp3, guild_id, tmp4);
        if (null != tmp15) {
          let arr = items.push(tmp15);
        }
      } else {
        let tmp5 = null != tmp;
        if (tmp5) {
          let isVideoFileResult = null != tmp;
          if (isVideoFileResult) {
            let obj = MediaFormatTesters;
            isVideoFileResult = obj.isVideoFile(tmp.filename);
          }
          if (isVideoFileResult) {
            isVideoFileResult = null != tmp.proxy_url;
          }
          tmp5 = isVideoFileResult;
        }
      }
      let tmp17 = null != tmp;
      if (tmp17) {
        let hasFlagResult = null != tmp.flags;
        if (hasFlagResult) {
          let obj2 = FlagUtils;
          hasFlagResult = obj2.hasFlag(tmp.flags, MessageAttachmentFlags.IS_THUMBNAIL);
        }
        tmp17 = hasFlagResult;
      }
      let sum = num2;
      if (!tmp17) {
        sum = num2 + 1;
      }
      num = num + 1;
      num2 = sum;
    } while (num < message2.attachments.length);
  }
  for (let num3 = 0; num3 < message2.embeds.length; num3 = num3 + 1) {
    let tmp23 = message2.embeds[num3];
    if (null == GRAVITY_VALID_EMBED_TYPES) {
      let tmp25 = null != tmp23.image || null != tmp23.thumbnail;
      if (tmp25) {
        let tmp32 = extractMediaFromEmbed(tmp23, message, message2, tmp24, guild_id);
        if (null != tmp32) {
          let arr3 = items.push(tmp32);
        }
      }
    }
  }
  return items;
}
export function setMediaSourcePortal(items1, portal) {
  let first = items1;
  if (Array.isArray(items1)) {
    first = items1[0];
  }
  if (!tmp2) {
    const _Array = Array;
    if (Array.isArray(items1)) {
      items1[0].portal = portal;
    } else {
      items1.portal = portal;
    }
  }
}
export function getSelectedMediaSource(mediaViewerSyncer) {
  const index = mediaViewerSyncer.index;
  value = index.get();
  if (value >= 0) {
    if (value < mediaViewerSyncer.sources.length) {
      let tmp2 = null;
      if (null != mediaViewerSyncer.sources[value]) {
        const _Array = Array;
        let tmp4 = arr;
        if (Array.isArray(arr)) {
          tmp4 = arr[arr.length - 1];
        }
        tmp2 = tmp4;
      }
      return tmp2;
    }
  }
  return null;
}
export function useSelectedMediaSource(syncer) {
  const tmp = useStateFromSharedValueDefault(syncer.index);
  closure_1 = tmp;
  items = [syncer.sources, tmp];
  const items1 = [
    tmp,
    noop.useMemo(() => {
      if (closure_1 >= 0) {
        if (closure_1 < syncer.sources.length) {
          let tmp2 = null;
          if (null != syncer.sources[closure_1]) {
            const _Array = Array;
            let tmp4 = arr;
            if (Array.isArray(arr)) {
              tmp4 = arr[arr.length - 1];
            }
            tmp2 = tmp4;
          }
          return tmp2;
        }
      }
      return null;
    }, items),
  ];
  return items1;
}
export function downloadMediaAsset(mediaUrl, VIDEO) {
  closure_0 = VIDEO;
  return NativeMediaManagerModuleDefault.downloadMediaAsset(mediaUrl, VIDEO).then(() => {
    if (ConstantsIOS.MediaType.IMAGE === closure_0) {
      ToastUtils.presentImageSaved();
      const tmp2Result = ToastUtils;
    } else if (ConstantsIOS.MediaType.GIF === closure_0) {
      ToastUtils.presentGifSaved();
      const tmp2Result3 = ToastUtils;
    } else if (ConstantsIOS.MediaType.VIDEO === closure_0) {
      ToastUtils.presentVideoSaved();
      const tmp2Result4 = ToastUtils;
    }
    const MediaViewerAnalytics = MediaViewerAnalyticsManager.MediaViewerAnalytics;
    const result = MediaViewerAnalytics.trackMediaViewerDownloadButtonTapped();
  }, handleDownloadError);
}
export function downloadMediaAssetWithContentType(mediaUrl, VIDEO, contentType) {
  closure_0 = VIDEO;
  if (null != contentType) {
    let result = NativeMediaManagerModuleDefault.downloadMediaAssetWithContentType(mediaUrl, VIDEO, contentType);
  } else {
    result = NativeMediaManagerModuleDefault.downloadMediaAsset(mediaUrl, VIDEO);
  }
  return result.then(() => {
    if (ConstantsIOS.MediaType.IMAGE === closure_0) {
      ToastUtils.presentImageSaved();
      const tmp2Result = ToastUtils;
    } else if (ConstantsIOS.MediaType.GIF === closure_0) {
      ToastUtils.presentGifSaved();
      const tmp2Result3 = ToastUtils;
    } else if (ConstantsIOS.MediaType.VIDEO === closure_0) {
      ToastUtils.presentVideoSaved();
      const tmp2Result4 = ToastUtils;
    }
    const MediaViewerAnalytics = MediaViewerAnalyticsManager.MediaViewerAnalytics;
    const result = MediaViewerAnalytics.trackMediaViewerDownloadButtonTapped();
  }, handleDownloadError);
}
export function getYoutubeClipVideoIdFromURI(uri) {
  const match = uri.match(
    /^https:\/\/www\.youtube\.com\/embed\/([A-Za-z0-9_-]*)(\?clip=([A-Za-z0-9_-]+)(&clipt=([A-Za-z0-9_-]+)))?$/,
  );
  if (null != match) {
    if (6 === match.length) {
      let tmp4 = null;
      if (null != match[1]) {
        tmp4 = null;
        if (null != tmp2) {
          tmp4 = null;
          if (null != tmp3) {
            const obj = { videoId: tmp, clip: tmp2, clipt: tmp3 };
            tmp4 = obj;
          }
        }
      }
      return tmp4;
    }
  }
  return null;
}
export function getYoutubeVideoIdFromURI(uri) {
  let match = uri.match(/^https:\/\/www\.youtube\.com\/embed\/([A-Za-z0-9_-]*)(\?start=([0-9]+))?$/);
  let tmp = null;
  if (null != match) {
    tmp = null;
    if (null != match[1]) {
      tmp = null;
      if (11 === match[1].length) {
        if (4 !== match.length) {
          const obj = { videoId: match[1] };
        }
        const obj2 = { videoId: match[1], start: null };
        const _Number = Number;
        match = Number(match[3]);
        obj2.start = match;
      }
    }
  }
  return tmp;
}
export { VideoSourceType };
export function getVideoSourceType(source) {
  if (null != source.videoURI) {
    const obj = MediaFormatTesters;
    if (obj.isWebPlayerVideoUrl(source.videoURI)) {
      let PORTAL = obj.WEB_FILE_IFRAME;
    }
    return PORTAL;
  }
  if (null != source.portal) {
    if (!obj2.isPortalExpired(source.portal)) {
      PORTAL = obj.PORTAL;
    }
    obj2 = MediaModalPortal;
  }
  if (null == source.embedURI) {
    const DEFAULT = obj.DEFAULT;
  }
  const TIKTOK_IFRAME = obj.TIKTOK_IFRAME;
}
export function supportOverlayVideoControls(videoURI) {
  let tmp = null != videoURI.videoURI;
  if (tmp) {
    tmp = true !== videoURI.isGIFV;
  }
  if (!tmp) {
    let tmp2 = null != videoURI.embedURI;
    if (tmp2) {
      tmp2 = "TikTok" === videoURI.embedProviderName;
    }
    tmp = tmp2;
  }
  return tmp;
}
export function isGIFSource(sourceURI) {
  return MediaFormatTesters.urlMatchesFileExtension(sourceURI.sourceURI, ConstantsIOS.GIF_RE_IOS);
}
export function isAnimatedImageSource(source) {
  let result = MediaFormatTesters.urlMatchesFileExtension(source.sourceURI, ConstantsIOS.GIF_RE_IOS);
  if (!result) {
    const toURLSafeResult = URLUtilsDefault.toURLSafe(source.uri);
    value = undefined;
    if (toURLSafeResult != null) {
      const searchParams = toURLSafeResult.searchParams;
      value = searchParams.get("animated");
    }
    result = "true" === value;
  }
  return result;
}
