// discord_app/modules/messages/native/renderer/transformMessageComponents.tsx
import DurationsDefault from "../../../../utils/Durations.tsx";
import GlobalUtils from "../../../../utils/GlobalUtils.tsx";
import URLUtilsDefault from "../../../../utils/URLUtils.tsx";
import MediaFormatTesters from "../../MediaFormatTesters.tsx";
import InteractionComponentUtils from "../../../interaction_components/InteractionComponentUtils.tsx";
import RowGeneratorUtilsDefault from "RowGeneratorUtils.tsx";
import RowGeneratorTypes from "RowGeneratorTypes.tsx";
import _objectWithoutProperties from "../../../../../_runtime/metro/00109__objectWithoutProperties.js";
import priv from "../../../../../_runtime/01458_priv.js";

const util = tmp4(1113);
const FlagUtils = tmp4(1407);
const AgeVerificationUtils = tmp4(5837);
const MediaTypes = tmp4(6129);
const sanitizeMediaDimension = tmp4(8608);
const ExplicitMediaUtils = tmp4(8629);
require = fn;
function transformToRowGeneratedComponent(message, accessory) {
  _require = message;
  importDefault = accessory;
  message = message.message;
  ({ interaction, guildId, shouldDisableInteractiveComponents, shouldObscureSpoiler } = message);
  const enabledContentHarmTypeFlags = message.enabledContentHarmTypeFlags;
  ({ shouldShowMosaicMediaDescriptions: processColor, shouldAgeVerify } = message);
  colors = message.colors;
  const type = accessory.type;
  let tmp = _require;
  let tmp2 = message;
  if (require("Server").ComponentType.ACTION_ROW === type) {
    let components = accessory.components;
    let mapped = components.map((item) => {
      const tmp = transformToRowGeneratedComponent(closure_0, item);
      let tmp2 = null;
      if (null != tmp) {
        tmp2 = tmp;
      }
      return tmp2;
    });
    let obj2 = {};
    const found = mapped.filter(tmp(tmp2[5]).isNotNullish);
    let merged = Object.assign(accessory);
    obj2.components = found;
    obj2.errorText = tmp(tmp2[7]).getLayoutComponentErrorText(interaction, message, accessory);
    return obj2;
  } else if (tmp(tmp2[6]).ComponentType.BUTTON === type) {
    if (accessory.style === tmp(tmp2[6]).ButtonStyle.PREMIUM) {
      const intl6 = tmp(tmp2[8]).intl;
      let label = intl6.string(tmp(tmp2[8]).t.CHa0vN);
    } else {
      label = accessory.label;
    }
    let obj3 = {};
    const merged1 = Object.assign(accessory);
    obj3.state = tmp(tmp2[9]).getActionComponentState(interaction, accessory, shouldDisableInteractiveComponents);
    obj3.label = label;
    return obj3;
  } else if (tmp(tmp2[6]).ComponentType.STRING_SELECT === type) {
    const initialStringSelectOptions = tmp(tmp2[10]).getInitialStringSelectOptions(accessory, message.id);
    const mapped1 = initialStringSelectOptions.map((item) => {
      closure_0 = item;
      const options = accessory.options;
      return options.findIndex((value) => value.value === closure_0);
    });
    const found1 = mapped1.filter((item) => -1 !== item);
    const obj4 = {};
    const merged2 = Object.assign(accessory);
    const tmpResult32 = tmp(tmp2[10]);
    obj4.state = tmp(tmp2[9]).getActionComponentState(interaction, accessory, shouldDisableInteractiveComponents);
    obj4.selectedOptions = found1;
    const tmpResult33 = tmp(tmp2[9]);
    obj4.placeholder = tmp(tmp2[7]).getSelectPlaceholder(accessory);
    closure_130_0 = accessory;
    closure_130_1 = found1;
    closure_130_2 = (arg0) => accessory.options[arg0].label;
    const tmpResult34 = tmp(tmp2[7]);
    const obj5 = {
      expensive() {
        if (null != accessory) {
          if (0 !== accessory.length) {
            const mapped = accessory.map(message);
            const intl = util.intl;
            const obj = { selections: mapped.join(",") };
            return intl.formatToPlainString(util.t["I/ROH+"], obj);
          }
        }
        const placeholder = InteractionComponentUtils.getSelectPlaceholder(closure_0);
        const intl2 = util.intl;
        return intl2.formatToPlainString(util.t["3aednA"], { placeholder });
      },
      cheap: null,
    };
    const tmpResult35 = tmp(tmp2[20]);
    obj5.cheap = tmp(tmp2[7]).getSelectPlaceholder(accessory);
    obj4.accessibilityLabel = tmpResult35.getAccessibilityLabelOrCheapFallbackUnsafe(obj5);
    return obj4;
  } else {
    if (tmp(tmp2[6]).ComponentType.USER_SELECT !== type) {
      if (tmp(tmp2[6]).ComponentType.ROLE_SELECT !== type) {
        if (tmp(tmp2[6]).ComponentType.MENTIONABLE_SELECT !== type) {
          if (tmp(tmp2[6]).ComponentType.CHANNEL_SELECT !== type) {
            if (tmp(tmp2[6]).ComponentType.SECTION === type) {
              let tmp67 = null;
              if (null != accessory.accessory) {
                const tmp69 = transformToRowGeneratedComponent(message, accessory.accessory);
                let tmp70 = null;
                if (null != tmp69) {
                  tmp70 = tmp69;
                }
                tmp67 = tmp70;
              }
              let obj6 = {};
              const merged3 = Object.assign(accessory);
              const components1 = accessory.components;
              const mapped2 = components1.map((item) => {
                const tmp = transformToRowGeneratedComponent(closure_0, item);
                let tmp2 = null;
                if (null != tmp) {
                  tmp2 = tmp;
                }
                return tmp2;
              });
              obj6.components = mapped2.filter(tmp(tmp2[5]).isNotNullish);
              obj6.accessory = tmp67;
              obj6.errorText = tmp(tmp2[7]).getLayoutComponentErrorText(interaction, message, accessory);
              return obj6;
            } else if (tmp(tmp2[6]).ComponentType.TEXT_DISPLAY === type) {
              const obj7 = {};
              const merged4 = Object.assign(accessory);
              const textDisplayComponent = message.markdownConfigs.textDisplayComponent;
              const content = accessory.content;
              let _HermesInternal = HermesInternal;
              let combined = "" + textDisplayComponent.type + "-" + message.id + "-" + content;
              value = importDefaultResult1.get(combined);
              if (null == value) {
                const obj8 = {};
                const merged5 = Object.assign(textDisplayComponent.parserState);
                const parseToASTResult = require("MarkupUtils").parseToAST(content, true, obj8);
                let result = importDefaultResult1.set(combined, parseToASTResult);
                value = parseToASTResult;
                const obj36 = require("MarkupUtils");
              }
              obj7.content = value;
              return obj7;
            } else if (tmp(tmp2[6]).ComponentType.THUMBNAIL === type) {
              ({ width, height, contentType } = accessory.media);
              if (null != width) {
                if (width > 0) {
                  if (null != height) {
                    if (height > 0) {
                      if (tmpResult38.isImageContentType(contentType)) {
                        let VISUAL_PLACEHOLDER = tmp(tmp2[14]).MediaGalleryItemType.IMAGE;
                      } else {
                        if (tmpResult39.isVideoContentType(contentType)) {
                          VISUAL_PLACEHOLDER = tmp(tmp2[14]).MediaGalleryItemType.VIDEO;
                        }
                        tmpResult39 = tmp(tmp2[21]);
                      }
                      tmpResult38 = tmp(tmp2[21]);
                    }
                    let str2 = "generic";
                    if (VISUAL_PLACEHOLDER === tmp(tmp2[14]).MediaGalleryItemType.IMAGE) {
                      str2 = "image";
                    }
                    const obj9 = {
                      type: str2,
                      mediaItem: null,
                      isSpoilered: null,
                      isAuthorBot: null,
                      shouldObscureSpoiler: null,
                      shouldAgeVerify: null,
                      enabledContentHarmTypeFlags: null,
                    };
                    ({ media: obj30.mediaItem, spoiler: spoiler2 } = accessory);
                    if (spoiler2 == null) {
                      spoiler2 = false;
                    }
                    obj9.isSpoilered = spoiler2;
                    obj9.isAuthorBot = message.author.bot;
                    obj9.shouldObscureSpoiler = shouldObscureSpoiler;
                    obj9.shouldAgeVerify = shouldAgeVerify;
                    obj9.enabledContentHarmTypeFlags = enabledContentHarmTypeFlags;
                    let unfurledMediaItemObscurityProps = tmp(tmp2[13]).getUnfurledMediaItemObscurityProps(obj9);
                    const isObscured2 = unfurledMediaItemObscurityProps.isObscured;
                    let isVerifiedTeenResult = isObscured2;
                    ({
                      isSpoiler: isSpoiler2,
                      spoilerDescription: spoilerDescription2,
                      obscureDescription: obscureDescription2,
                      obscureAwaitingScan: obscureAwaitingScan2,
                    } = unfurledMediaItemObscurityProps);
                    if (isObscured2) {
                      isVerifiedTeenResult = tmp(tmp2[15]).isVerifiedTeen();
                      const tmpResult41 = tmp(tmp2[15]);
                    }
                    const obj10 = {};
                    const merged6 = Object.assign(accessory);
                    obj10.media = transformUnfurledMediaItem(accessory.media, message);
                    obj10.isSpoiler = isSpoiler2;
                    obj10.spoilerDescription = spoilerDescription2;
                    obj10.isObscure = isObscured2;
                    obj10.isObscureAwaitingScan = obscureAwaitingScan2;
                    obj10.obscureDescription = obscureDescription2;
                    let tmp52 = isObscured2;
                    if (isObscured2) {
                      tmp52 = shouldAgeVerify;
                    }
                    obj10.verifyAge = tmp52;
                    obj10.obscureHideControls = isVerifiedTeenResult;
                    obj10.obscureIsOpaque = isObscured2;
                    let intl4 = tmp(tmp2[8]).intl;
                    obj10.descriptionHint = intl4.string(tmp(tmp2[8]).t.IPzNKE);
                    const intl5 = tmp(tmp2[8]).intl;
                    obj10.accessibilityRole = intl5.string(tmp(tmp2[8]).t.fKyfca);
                    return obj10;
                  }
                }
              }
              VISUAL_PLACEHOLDER = tmp(tmp2[14]).MediaGalleryItemType.VISUAL_PLACEHOLDER;
            } else if (tmp(tmp2[6]).ComponentType.MEDIA_GALLERY === type) {
              items = accessory.items;
              const mapped3 = items.map((media, index) => {
                ({ width, height, contentType } = media.media);
                if (null != width) {
                  if (width > 0) {
                    if (null != height) {
                      if (height > 0) {
                        if (obj.isImageContentType(contentType)) {
                          let VISUAL_PLACEHOLDER = RowGeneratorTypes.MediaGalleryItemType.IMAGE;
                        } else {
                          if (tmpResult.isVideoContentType(contentType)) {
                            VISUAL_PLACEHOLDER = RowGeneratorTypes.MediaGalleryItemType.VIDEO;
                          }
                          tmpResult = MediaFormatTesters;
                        }
                        obj = MediaFormatTesters;
                      }
                      let str = "image";
                      if (VISUAL_PLACEHOLDER !== RowGeneratorTypes.MediaGalleryItemType.IMAGE) {
                        let str2 = "generic";
                        if (VISUAL_PLACEHOLDER === RowGeneratorTypes.MediaGalleryItemType.VIDEO) {
                          str2 = "video";
                        }
                        str = str2;
                      }
                      const obj2 = {
                        type: str,
                        mediaItem: null,
                        isSpoilered: null,
                        isAuthorBot: null,
                        shouldObscureSpoiler: null,
                        enabledContentHarmTypeFlags: null,
                        shouldAgeVerify: null,
                      };
                      ({ media: obj4.mediaItem, spoiler } = media);
                      if (spoiler == null) {
                        spoiler = false;
                      }
                      obj2.isSpoilered = spoiler;
                      obj2.isAuthorBot = message.author.bot;
                      obj2.shouldObscureSpoiler = shouldObscureSpoiler;
                      obj2.enabledContentHarmTypeFlags = enabledContentHarmTypeFlags;
                      obj2.shouldAgeVerify = shouldAgeVerify;
                      const unfurledMediaItemObscurityProps =
                        ExplicitMediaUtils.getUnfurledMediaItemObscurityProps(obj2);
                      const isObscured = unfurledMediaItemObscurityProps.isObscured;
                      let isVerifiedTeenResult = isObscured;
                      ({ isSpoiler, spoilerDescription, obscureDescription, obscureAwaitingScan } =
                        unfurledMediaItemObscurityProps);
                      if (isObscured) {
                        isVerifiedTeenResult = AgeVerificationUtils.isVerifiedTeen();
                        const tmp4Result2 = AgeVerificationUtils;
                      }
                      if (VISUAL_PLACEHOLDER !== RowGeneratorTypes.MediaGalleryItemType.VIDEO) {
                        const obj3 = {};
                        const merged = Object.assign(media);
                        obj3.media = transformUnfurledMediaItem(media.media, closure_0);
                        obj3.mediaType = VISUAL_PLACEHOLDER;
                        obj3.videoPreviewUrl = tmp12;
                        obj3.isSpoiler = isSpoiler;
                        obj3.spoilerDescription = spoilerDescription;
                        obj3.isObscure = isObscured;
                        obj3.isObscureAwaitingScan = obscureAwaitingScan;
                        obj3.obscureDescription = obscureDescription;
                        let tmp22 = isObscured;
                        if (isObscured) {
                          tmp22 = shouldAgeVerify;
                        }
                        obj3.verifyAge = tmp22;
                        obj3.obscureHideControls = isVerifiedTeenResult;
                        obj3.obscureIsOpaque = isObscured;
                        obj3.showDescription = showDescription;
                        if (VISUAL_PLACEHOLDER === RowGeneratorTypes.MediaGalleryItemType.VIDEO) {
                          const intl2 = util.intl;
                          let stringResult = intl2.string(util.t["BEWw/7"]);
                        } else {
                          const intl = util.intl;
                          stringResult = intl.string(util.t.IPzNKE);
                        }
                        obj3.descriptionHint = stringResult;
                        if (VISUAL_PLACEHOLDER === RowGeneratorTypes.MediaGalleryItemType.VIDEO) {
                          const intl4 = util.intl;
                          let stringResult1 = intl4.string(util.t["/SCpvi"]);
                        } else {
                          const intl3 = util.intl;
                          stringResult1 = intl3.string(util.t.fKyfca);
                        }
                        obj3.accessibilityRole = stringResult1;
                        let combined = null;
                        if (VISUAL_PLACEHOLDER === RowGeneratorTypes.MediaGalleryItemType.VIDEO) {
                          const _HermesInternal = HermesInternal;
                          combined = "" + message.id + "_MediaGallery(" + accessory.id + ")_" + index;
                        }
                        obj3.portalId = combined;
                        let tmp16 = obj3;
                      } else {
                        const str3 = URLUtilsDefault.toURLSafe(media.media.proxyUrl);
                        let str1 = null;
                        if (null != str3) {
                          const searchParams = str3.searchParams;
                          const result = searchParams.set("format", "webp");
                          str1 = str3.toString();
                        }
                        tmp16 = null;
                        tmp12 = str1;
                      }
                      return tmp16;
                    }
                  }
                }
                VISUAL_PLACEHOLDER = RowGeneratorTypes.MediaGalleryItemType.VISUAL_PLACEHOLDER;
              });
              const found2 = mapped3.filter(tmp(tmp2[5]).isNotNullish);
              let tmp41 = null;
              if (0 !== found2.length) {
                const obj11 = {};
                const merged7 = Object.assign(accessory);
                obj11.items = found2;
                tmp41 = obj11;
              }
              return tmp41;
            } else if (tmp(tmp2[6]).ComponentType.FILE === type) {
              const obj12 = {
                type: "file",
                mediaItem: null,
                isSpoilered: null,
                isAuthorBot: null,
                shouldObscureSpoiler: null,
                shouldAgeVerify: null,
                enabledContentHarmTypeFlags: null,
              };
              ({ file: obj21.mediaItem, spoiler } = accessory);
              if (spoiler == null) {
                spoiler = false;
              }
              obj12.isSpoilered = spoiler;
              obj12.isAuthorBot = message.author.bot;
              obj12.shouldObscureSpoiler = shouldObscureSpoiler;
              obj12.shouldAgeVerify = shouldAgeVerify;
              obj12.enabledContentHarmTypeFlags = enabledContentHarmTypeFlags;
              const unfurledMediaItemObscurityProps1 = tmp(tmp2[13]).getUnfurledMediaItemObscurityProps(obj12);
              let isObscured = unfurledMediaItemObscurityProps1.isObscured;
              let isVerifiedTeenResult1 = isObscured;
              ({ isSpoiler, spoilerDescription, obscureDescription, obscureAwaitingScan } =
                unfurledMediaItemObscurityProps1);
              if (isObscured) {
                isVerifiedTeenResult1 = tmp(tmp2[15]).isVerifiedTeen();
                const tmpResult43 = tmp(tmp2[15]);
              }
              const obj13 = {};
              const merged8 = Object.assign(accessory);
              obj13.file = transformUnfurledMediaItem(accessory.file, message);
              let name = accessory.name;
              if (name == null) {
                let intl3 = tmp(tmp2[8]).intl;
                name = intl3.string(tmp(tmp2[8]).t.GnuJ5u);
              }
              obj13.name = name;
              const tmpResult42 = tmp(tmp2[13]);
              let num2 = accessory.size;
              if (num2 == null) {
                num2 = 0;
              }
              obj13.size = require("noConflict").filesize(num2);
              const obj24 = require("noConflict");
              obj13.isSuspiciousDownload = null != tmp(tmp2[17]).isSuspiciousDownload(accessory.file.url);
              obj13.isSpoiler = isSpoiler;
              obj13.spoilerDescription = spoilerDescription;
              obj13.isObscure = isObscured;
              obj13.isObscureAwaitingScan = obscureAwaitingScan;
              obj13.obscureDescription = obscureDescription;
              let tmp40 = isObscured;
              if (isObscured) {
                tmp40 = shouldAgeVerify;
              }
              obj13.verifyAge = tmp40;
              obj13.obscureHideControls = isVerifiedTeenResult1;
              obj13.obscureIsOpaque = isObscured;
              return obj13;
            } else if (tmp(tmp2[6]).ComponentType.SEPARATOR === type) {
              return accessory;
            } else if (tmp(tmp2[6]).ComponentType.CONTENT_INVENTORY_ENTRY === type) {
              const obj14 = { type: null, id: null, contentInventoryEntry: null };
              ({ type: obj17.type, id: obj17.id } = accessory);
              const obj15 = { component: accessory, message };
              obj14.contentInventoryEntry = tmp(tmp2[18]).transformToRowGeneratedContentInventoryEntryComponent(obj15);
              return obj14;
            } else if (tmp(tmp2[6]).ComponentType.CONTAINER === type) {
              const obj16 = {};
              const merged9 = Object.assign(accessory);
              const components2 = accessory.components;
              const mapped4 = components2.map((item) => {
                const tmp = transformToRowGeneratedComponent(closure_0, item);
                let tmp2 = null;
                if (null != tmp) {
                  tmp2 = tmp;
                }
                return tmp2;
              });
              obj16.components = mapped4.filter(tmp(tmp2[5]).isNotNullish);
              let tmp28 = null;
              if (null != accessory.accentColor) {
                tmp28 = processColor(tmp(tmp2[19]).int2hsl(accessory.accentColor));
                const tmpResult46 = tmp(tmp2[19]);
              }
              obj16.accentColor = tmp28;
              obj16.isSpoiler = accessory.spoiler && shouldObscureSpoiler;
              let stringResult = null;
              if (accessory.spoiler && shouldObscureSpoiler) {
                let intl2 = tmp(tmp2[8]).intl;
                stringResult = intl2.string(tmp(tmp2[8]).t.C8ci33);
              }
              obj16.spoilerDescription = stringResult;
              let embedBackgroundColor = colors.embedBackgroundColor;
              if (embedBackgroundColor == null) {
                embedBackgroundColor = null;
              }
              obj16.themedBackgroundColor = embedBackgroundColor;
              return obj16;
            } else if (tmp(tmp2[6]).ComponentType.CHECKPOINT_CARD === type) {
              const checkpointData = accessory.checkpointData;
              const tmp11 = enabledContentHarmTypeFlags(accessory, shouldObscureSpoiler);
              const version = checkpointData.version;
              if (shouldAgeVerify.V2025 === version) {
                const obj18 = {};
                const merged10 = Object.assign(tmp11);
                obj18.checkpointData = tmp(tmp2[30]).transformCheckpoint2025CardToRowGeneratedComponent(
                  checkpointData,
                  message,
                );
                let obj22 = obj18;
                const tmpResult47 = tmp(tmp2[30]);
              } else {
                if (tmp12.V2026 === version) {
                  if (tmpResult48.getIsCheckpointCardEnabled("transformCheckpointCardToRowGeneratedComponent")) {
                    const cardColors = tmp(tmp2[32]).getCardColors(checkpointData.cardColorPalette);
                    const tmpResult49 = tmp(tmp2[32]);
                    const tmpResult50 = tmp(tmp2[33]);
                    const processColorOrThrowResult = tmp(tmp2[33]).processColorOrThrow(
                      cardColors.primaryBackgroundColor,
                    );
                    const tmpResult51 = tmp(tmp2[33]);
                    const processColorOrThrowResult1 = tmp(tmp2[33]).processColorOrThrow(
                      cardColors.secondaryBackgroundColor,
                    );
                    const obj19 = {};
                    const tmpResult52 = tmp(tmp2[33]);
                    const merged11 = Object.assign(tmp11);
                    const processColorOrThrowResult2 = tmp(tmp2[33]).processColorOrThrow(
                      cardColors.tertiaryBackgroundColor,
                    );
                    const obj20 = {
                      checkpointData,
                      message,
                      primaryBackgroundColor: processColorOrThrowResult,
                      secondaryBackgroundColor: processColorOrThrowResult1,
                      tertiaryBackgroundColor: processColorOrThrowResult2,
                    };
                    obj19.checkpointData = tmp(tmp2[34]).transformCheckpoint2026CardToRowGeneratedComponent(obj20);
                    obj22 = obj19;
                    const tmpResult53 = tmp(tmp2[34]);
                  }
                  tmpResult48 = tmp(tmp2[31]);
                }
                obj22 = { type: tmp(tmp2[6]).ComponentType.UNKNOWN, id: accessory.id };
              }
              return obj22;
            } else if (tmp(tmp2[6]).ComponentType.COLLAPSIBLE === type) {
              const obj23 = {};
              const merged12 = Object.assign(accessory);
              let embedBackgroundColor1 = colors.embedBackgroundColor;
              if (embedBackgroundColor1 == null) {
                embedBackgroundColor1 = null;
              }
              obj23.themedBackgroundColor = embedBackgroundColor1;
              const items1 = accessory.items;
              obj23.items = items1.map((components) => {
                const obj = {};
                const merged = Object.assign(components);
                components = components.components;
                const mapped = components.map((item) => {
                  const tmp = transformToRowGeneratedComponent(message, item);
                  let tmp2 = null;
                  if (null != tmp) {
                    tmp2 = tmp;
                  }
                  return tmp2;
                });
                obj.components = mapped.filter(GlobalUtils.isNotNullish);
                return obj;
              });
              obj23.errorText = tmp(tmp2[7]).getLayoutComponentErrorText(interaction, message, accessory);
              return obj23;
            } else if (tmp(tmp2[6]).ComponentType.OVERFLOW_MENU === type) {
              let obj = { type: null, id: null, accessibilityLabel: null };
              ({ type: obj.type, id: obj.id } = accessory);
              let intl = tmp(tmp2[8]).intl;
              obj.accessibilityLabel = intl.string(tmp(tmp2[8]).t.asPo8x);
              return obj;
            } else {
              const type2 = accessory.type;
              return null;
            }
          }
        }
      }
    }
    const initialSnowflakeSelectOptions = tmp(tmp2[11]).getInitialSnowflakeSelectOptions(
      accessory,
      message.id,
      guildId,
    );
    const obj25 = {};
    const merged13 = Object.assign(accessory);
    const tmpResult55 = tmp(tmp2[11]);
    obj25.state = tmp(tmp2[9]).getActionComponentState(interaction, accessory, shouldDisableInteractiveComponents);
    const tmpResult56 = tmp(tmp2[9]);
    obj25.selectedOptions = tmp(tmp2[12]).transformSearchableSelectOptions(initialSnowflakeSelectOptions, guildId);
    const tmpResult57 = tmp(tmp2[12]);
    obj25.placeholder = tmp(tmp2[7]).getSelectPlaceholder(accessory);
    closure_129_0 = accessory;
    closure_129_1 = initialSnowflakeSelectOptions;
    closure_129_2 = (label) => label.label;
    const tmpResult58 = tmp(tmp2[7]);
    const obj26 = {
      expensive() {
        if (null != accessory) {
          if (0 !== accessory.length) {
            const mapped = accessory.map(message);
            const intl = util.intl;
            const obj = { selections: mapped.join(",") };
            return intl.formatToPlainString(util.t["I/ROH+"], obj);
          }
        }
        const placeholder = InteractionComponentUtils.getSelectPlaceholder(closure_0);
        const intl2 = util.intl;
        return intl2.formatToPlainString(util.t["3aednA"], { placeholder });
      },
      cheap: null,
    };
    const tmpResult59 = tmp(tmp2[20]);
    obj26.cheap = tmp(tmp2[7]).getSelectPlaceholder(accessory);
    obj25.accessibilityLabel = tmpResult59.getAccessibilityLabelOrCheapFallbackUnsafe(obj26);
    return obj25;
  }
}
function transformUnfurledMediaItem(media, shouldShowMedia) {
  ({ width, height, contentType } = media);
  if (null != width) {
    if (width > 0) {
      if (null != height) {
        if (height > 0) {
          if (obj.isImageContentType(contentType)) {
            let VISUAL_PLACEHOLDER = RowGeneratorTypes.MediaGalleryItemType.IMAGE;
          } else {
            if (tmpResult.isVideoContentType(contentType)) {
              VISUAL_PLACEHOLDER = RowGeneratorTypes.MediaGalleryItemType.VIDEO;
            }
            tmpResult = MediaFormatTesters;
          }
          obj = MediaFormatTesters;
        }
        const size = {};
        const merged = Object.assign(media);
        size.srcIsAnimated = FlagUtils.hasFlag(media.flags, MediaTypes.UnfurledMediaItemFlags.IS_ANIMATED);
        if (!shouldShowMedia.shouldShowMedia) {
          size.height = 0;
          size.width = 0;
        }
        if (VISUAL_PLACEHOLDER === RowGeneratorTypes.MediaGalleryItemType.IMAGE) {
          const obj4 = RowGeneratorUtilsDefault;
          ({ proxyUrl, width: width2 } = size);
          if (width2 == null) {
            width2 = 0;
          }
          let num3 = size.height;
          if (num3 == null) {
            num3 = 0;
          }
          size.proxyUrl = obj4.getImageSrc(
            proxyUrl,
            width2,
            num3,
            !shouldShowMedia.shouldAutoPlayGifs,
            size.srcIsAnimated,
          );
        }
        const tmp4Result = FlagUtils;
        size.width = sanitizeMediaDimension.sanitizeMediaDimension(size.width);
        const tmp4Result3 = sanitizeMediaDimension;
        size.height = sanitizeMediaDimension.sanitizeMediaDimension(size.height);
        return size;
      }
    }
  }
  VISUAL_PLACEHOLDER = RowGeneratorTypes.MediaGalleryItemType.VISUAL_PLACEHOLDER;
}
let closure_3 = ["checkpointData"];
const processColor = fn(17).processColor;
const CheckpointVersions = fn(6122).CheckpointVersions;
let closure_7 = fn(8615).TEXT_DISPLAY_COMPONENT_MARKDOWN_RENDER_OPTIONS;
let obj = { max: Infinity, maxAge: null, updateAgeOnGet: true };
obj.maxAge = 15 * DurationsDefault.Millis.MINUTE;
const importDefaultResult1 = new priv(obj);
let size = fn(2);
let result = size.fileFinishedImporting("modules/messages/native/renderer/transformMessageComponents.tsx");

export default function transformMessageComponents(message, arr) {
  const obj = {
    type: "textDisplayComponent",
    parserState: obj3(8525).getInitialParserStateFromMessage(message.message, closure_7),
  };
  obj3 = {};
  const merged = Object.assign(message);
  obj3.markdownConfigs = { textDisplayComponent: obj };
  const mapped = arr.map((item) => transformToRowGeneratedComponent(obj3, item));
  return mapped.filter(obj3(1257).isNotNullish);
}
export function getUnfurledMediaItemType(media) {
  ({ width, height, contentType } = media);
  if (null != width) {
    if (width > 0) {
      if (null != height) {
        if (height > 0) {
          if (obj.isImageContentType(contentType)) {
            return RowGeneratorTypes.MediaGalleryItemType.IMAGE;
          } else {
            if (tmpResult.isVideoContentType(contentType)) {
              return RowGeneratorTypes.MediaGalleryItemType.VIDEO;
            }
            tmpResult = MediaFormatTesters;
          }
          obj = MediaFormatTesters;
        }
      }
    }
  }
  return RowGeneratorTypes.MediaGalleryItemType.VISUAL_PLACEHOLDER;
}
