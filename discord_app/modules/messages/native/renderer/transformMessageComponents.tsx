// discord_app/modules/messages/native/renderer/transformMessageComponents.tsx
import DurationsDefault from "../../../../utils/Durations.tsx";
import GlobalUtils from "../../../../utils/GlobalUtils.tsx";
import URLUtilsDefault from "../../../../utils/URLUtils.tsx";
import MediaFormatTesters from "../../MediaFormatTesters.tsx";
import InteractionComponentUtils from "../../../interaction_components/InteractionComponentUtils.tsx";
import RowGeneratorUtilsDefault from "RowGeneratorUtils.tsx";
import RowGeneratorTypes from "RowGeneratorTypes.tsx";
import _objectWithoutProperties from "../../../../../_runtime/metro/00109__objectWithoutProperties.js";
import priv from "../../../../../_runtime/01457_priv.js";

const util = tmp4(1113);
const FlagUtils = tmp4(1407);
const AgeVerificationUtils = tmp4(5851);
const MediaTypes = tmp4(6143);
const sanitizeMediaDimension = tmp4(8623);
const ExplicitMediaUtils = tmp4(8644);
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
    const obj4 = {};
    const merged1 = Object.assign(accessory);
    obj4.state = tmp(tmp2[9]).getActionComponentState(interaction, accessory, shouldDisableInteractiveComponents);
    obj4.label = label;
    return obj4;
  } else if (tmp(tmp2[6]).ComponentType.STRING_SELECT === type) {
    const initialStringSelectOptions = tmp(tmp2[10]).getInitialStringSelectOptions(accessory, message.id);
    const mapped1 = initialStringSelectOptions.map((item) => {
      closure_0 = item;
      const options = accessory.options;
      return options.findIndex((value) => value.value === closure_0);
    });
    const found1 = mapped1.filter((item) => -1 !== item);
    const obj5 = {};
    const merged2 = Object.assign(accessory);
    const tmpResult33 = tmp(tmp2[10]);
    obj5.state = tmp(tmp2[9]).getActionComponentState(interaction, accessory, shouldDisableInteractiveComponents);
    obj5.selectedOptions = found1;
    const tmpResult34 = tmp(tmp2[9]);
    obj5.placeholder = tmp(tmp2[7]).getSelectPlaceholder(accessory);
    closure_130_0 = accessory;
    closure_130_1 = found1;
    closure_130_2 = (arg0) => accessory.options[arg0].label;
    const tmpResult35 = tmp(tmp2[7]);
    let obj6 = {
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
    const tmpResult36 = tmp(tmp2[20]);
    obj6.cheap = tmp(tmp2[7]).getSelectPlaceholder(accessory);
    obj5.accessibilityLabel = tmpResult36.getAccessibilityLabelOrCheapFallbackUnsafe(obj6);
    return obj5;
  } else {
    if (tmp(tmp2[6]).ComponentType.USER_SELECT !== type) {
      if (tmp(tmp2[6]).ComponentType.ROLE_SELECT !== type) {
        if (tmp(tmp2[6]).ComponentType.MENTIONABLE_SELECT !== type) {
          if (tmp(tmp2[6]).ComponentType.CHANNEL_SELECT !== type) {
            if (tmp(tmp2[6]).ComponentType.SECTION === type) {
              let tmp79 = null;
              if (null != accessory.accessory) {
                const tmp81 = transformToRowGeneratedComponent(message, accessory.accessory);
                let tmp82 = null;
                if (null != tmp81) {
                  tmp82 = tmp81;
                }
                tmp79 = tmp82;
              }
              const obj7 = {};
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
              obj7.components = mapped2.filter(tmp(tmp2[5]).isNotNullish);
              obj7.accessory = tmp79;
              obj7.errorText = tmp(tmp2[7]).getLayoutComponentErrorText(interaction, message, accessory);
              return obj7;
            } else if (tmp(tmp2[6]).ComponentType.TEXT_DISPLAY === type) {
              const obj8 = {};
              const merged4 = Object.assign(accessory);
              const textDisplayComponent = message.markdownConfigs.textDisplayComponent;
              const content = accessory.content;
              let _HermesInternal = HermesInternal;
              let combined = "" + textDisplayComponent.type + "-" + message.id + "-" + content;
              value = importDefaultResult1.get(combined);
              if (null == value) {
                const obj9 = {};
                const merged5 = Object.assign(textDisplayComponent.parserState);
                const parseToASTResult = require("MarkupUtils").parseToAST(content, true, obj9);
                let result = importDefaultResult1.set(combined, parseToASTResult);
                value = parseToASTResult;
                const obj38 = require("MarkupUtils");
              }
              obj8.content = value;
              return obj8;
            } else if (tmp(tmp2[6]).ComponentType.THUMBNAIL === type) {
              ({ width, height, contentType } = accessory.media);
              if (null != width) {
                if (width > 0) {
                  if (null != height) {
                    if (height > 0) {
                      if (tmpResult39.isImageContentType(contentType)) {
                        let VISUAL_PLACEHOLDER = tmp(tmp2[14]).MediaGalleryItemType.IMAGE;
                      } else {
                        if (tmpResult40.isVideoContentType(contentType)) {
                          VISUAL_PLACEHOLDER = tmp(tmp2[14]).MediaGalleryItemType.VIDEO;
                        }
                        tmpResult40 = tmp(tmp2[21]);
                      }
                      tmpResult39 = tmp(tmp2[21]);
                    }
                    let str2 = "generic";
                    if (VISUAL_PLACEHOLDER === tmp(tmp2[14]).MediaGalleryItemType.IMAGE) {
                      str2 = "image";
                    }
                    const obj10 = {
                      type: str2,
                      mediaItem: null,
                      isSpoilered: null,
                      isAuthorBot: null,
                      shouldObscureSpoiler: null,
                      shouldAgeVerify: null,
                      enabledContentHarmTypeFlags: null,
                    };
                    ({ media: obj32.mediaItem, spoiler: spoiler2 } = accessory);
                    if (spoiler2 == null) {
                      spoiler2 = false;
                    }
                    obj10.isSpoilered = spoiler2;
                    obj10.isAuthorBot = message.author.bot;
                    obj10.shouldObscureSpoiler = shouldObscureSpoiler;
                    obj10.shouldAgeVerify = shouldAgeVerify;
                    obj10.enabledContentHarmTypeFlags = enabledContentHarmTypeFlags;
                    let unfurledMediaItemObscurityProps = tmp(tmp2[13]).getUnfurledMediaItemObscurityProps(obj10);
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
                      const tmpResult42 = tmp(tmp2[15]);
                    }
                    const obj11 = {};
                    const merged6 = Object.assign(accessory);
                    obj11.media = transformUnfurledMediaItem(accessory.media, message);
                    obj11.isSpoiler = isSpoiler2;
                    obj11.spoilerDescription = spoilerDescription2;
                    obj11.isObscure = isObscured2;
                    obj11.isObscureAwaitingScan = obscureAwaitingScan2;
                    obj11.obscureDescription = obscureDescription2;
                    let tmp64 = isObscured2;
                    if (isObscured2) {
                      tmp64 = shouldAgeVerify;
                    }
                    obj11.verifyAge = tmp64;
                    obj11.obscureHideControls = isVerifiedTeenResult;
                    obj11.obscureIsOpaque = isObscured2;
                    let intl4 = tmp(tmp2[8]).intl;
                    obj11.descriptionHint = intl4.string(tmp(tmp2[8]).t.IPzNKE);
                    const intl5 = tmp(tmp2[8]).intl;
                    obj11.accessibilityRole = intl5.string(tmp(tmp2[8]).t.fKyfca);
                    return obj11;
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
              let tmp53 = null;
              if (0 !== found2.length) {
                const obj12 = {};
                const merged7 = Object.assign(accessory);
                obj12.items = found2;
                tmp53 = obj12;
              }
              return tmp53;
            } else if (tmp(tmp2[6]).ComponentType.FILE === type) {
              const obj13 = {
                type: "file",
                mediaItem: null,
                isSpoilered: null,
                isAuthorBot: null,
                shouldObscureSpoiler: null,
                shouldAgeVerify: null,
                enabledContentHarmTypeFlags: null,
              };
              ({ file: obj23.mediaItem, spoiler } = accessory);
              if (spoiler == null) {
                spoiler = false;
              }
              obj13.isSpoilered = spoiler;
              obj13.isAuthorBot = message.author.bot;
              obj13.shouldObscureSpoiler = shouldObscureSpoiler;
              obj13.shouldAgeVerify = shouldAgeVerify;
              obj13.enabledContentHarmTypeFlags = enabledContentHarmTypeFlags;
              const unfurledMediaItemObscurityProps1 = tmp(tmp2[13]).getUnfurledMediaItemObscurityProps(obj13);
              let isObscured = unfurledMediaItemObscurityProps1.isObscured;
              let isVerifiedTeenResult1 = isObscured;
              ({ isSpoiler, spoilerDescription, obscureDescription, obscureAwaitingScan } =
                unfurledMediaItemObscurityProps1);
              if (isObscured) {
                isVerifiedTeenResult1 = tmp(tmp2[15]).isVerifiedTeen();
                const tmpResult44 = tmp(tmp2[15]);
              }
              const obj14 = {};
              const merged8 = Object.assign(accessory);
              obj14.file = transformUnfurledMediaItem(accessory.file, message);
              let name = accessory.name;
              if (name == null) {
                let intl3 = tmp(tmp2[8]).intl;
                name = intl3.string(tmp(tmp2[8]).t.GnuJ5u);
              }
              obj14.name = name;
              const tmpResult43 = tmp(tmp2[13]);
              let num4 = accessory.size;
              if (num4 == null) {
                num4 = 0;
              }
              obj14.size = require("noConflict").filesize(num4);
              const obj26 = require("noConflict");
              obj14.isSuspiciousDownload = null != tmp(tmp2[17]).isSuspiciousDownload(accessory.file.url);
              obj14.isSpoiler = isSpoiler;
              obj14.spoilerDescription = spoilerDescription;
              obj14.isObscure = isObscured;
              obj14.isObscureAwaitingScan = obscureAwaitingScan;
              obj14.obscureDescription = obscureDescription;
              let tmp52 = isObscured;
              if (isObscured) {
                tmp52 = shouldAgeVerify;
              }
              obj14.verifyAge = tmp52;
              obj14.obscureHideControls = isVerifiedTeenResult1;
              obj14.obscureIsOpaque = isObscured;
              return obj14;
            } else if (tmp(tmp2[6]).ComponentType.SEPARATOR === type) {
              return accessory;
            } else if (tmp(tmp2[6]).ComponentType.CONTENT_INVENTORY_ENTRY === type) {
              const obj15 = { type: null, id: null, contentInventoryEntry: null };
              ({ type: obj19.type, id: obj19.id } = accessory);
              const obj16 = { component: accessory, message };
              obj15.contentInventoryEntry = tmp(tmp2[18]).transformToRowGeneratedContentInventoryEntryComponent(obj16);
              return obj15;
            } else if (tmp(tmp2[6]).ComponentType.CONTAINER === type) {
              const obj17 = {};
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
              obj17.components = mapped4.filter(tmp(tmp2[5]).isNotNullish);
              let tmp40 = null;
              if (null != accessory.accentColor) {
                tmp40 = processColor(tmp(tmp2[19]).int2hsl(accessory.accentColor));
                const tmpResult47 = tmp(tmp2[19]);
              }
              obj17.accentColor = tmp40;
              obj17.isSpoiler = accessory.spoiler && shouldObscureSpoiler;
              let stringResult = null;
              if (accessory.spoiler && shouldObscureSpoiler) {
                let intl2 = tmp(tmp2[8]).intl;
                stringResult = intl2.string(tmp(tmp2[8]).t.C8ci33);
              }
              obj17.spoilerDescription = stringResult;
              let embedBackgroundColor = colors.embedBackgroundColor;
              if (embedBackgroundColor == null) {
                embedBackgroundColor = null;
              }
              obj17.themedBackgroundColor = embedBackgroundColor;
              return obj17;
            } else if (tmp(tmp2[6]).ComponentType.CHECKPOINT_CARD === type) {
              const checkpointData = accessory.checkpointData;
              const tmp23 = enabledContentHarmTypeFlags(accessory, shouldObscureSpoiler);
              const version = checkpointData.version;
              if (shouldAgeVerify.V2025 === version) {
                const obj18 = {};
                const merged10 = Object.assign(tmp23);
                obj18.checkpointData = tmp(tmp2[30]).transformCheckpoint2025CardToRowGeneratedComponent(
                  checkpointData,
                  message,
                );
                let obj22 = obj18;
                const tmpResult48 = tmp(tmp2[30]);
              } else {
                if (tmp24.V2026 === version) {
                  if (tmpResult49.getIsCheckpointCardEnabled("transformCheckpointCardToRowGeneratedComponent")) {
                    const cardColors = tmp(tmp2[32]).getCardColors(checkpointData.cardColorPalette);
                    const tmpResult50 = tmp(tmp2[32]);
                    const tmpResult51 = tmp(tmp2[33]);
                    const processColorOrThrowResult = tmp(tmp2[33]).processColorOrThrow(
                      cardColors.primaryBackgroundColor,
                    );
                    const tmpResult52 = tmp(tmp2[33]);
                    const processColorOrThrowResult1 = tmp(tmp2[33]).processColorOrThrow(
                      cardColors.secondaryBackgroundColor,
                    );
                    const obj20 = {};
                    const tmpResult53 = tmp(tmp2[33]);
                    const merged11 = Object.assign(tmp23);
                    const processColorOrThrowResult2 = tmp(tmp2[33]).processColorOrThrow(
                      cardColors.tertiaryBackgroundColor,
                    );
                    const obj21 = {
                      checkpointData,
                      message,
                      primaryBackgroundColor: processColorOrThrowResult,
                      secondaryBackgroundColor: processColorOrThrowResult1,
                      tertiaryBackgroundColor: processColorOrThrowResult2,
                    };
                    obj20.checkpointData = tmp(tmp2[34]).transformCheckpoint2026CardToRowGeneratedComponent(obj21);
                    obj22 = obj20;
                    const tmpResult54 = tmp(tmp2[34]);
                  }
                  tmpResult49 = tmp(tmp2[31]);
                }
                obj22 = { type: tmp(tmp2[6]).ComponentType.UNKNOWN, id: accessory.id };
              }
              return obj22;
            } else if (tmp(tmp2[6]).ComponentType.COLLAPSIBLE === type) {
              const obj24 = {};
              const merged12 = Object.assign(accessory);
              let embedBackgroundColor1 = colors.embedBackgroundColor;
              if (embedBackgroundColor1 == null) {
                embedBackgroundColor1 = null;
              }
              obj24.themedBackgroundColor = embedBackgroundColor1;
              const items1 = accessory.items;
              obj24.items = items1.map((components) => {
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
              obj24.errorText = tmp(tmp2[7]).getLayoutComponentErrorText(interaction, message, accessory);
              return obj24;
            } else if (tmp(tmp2[6]).ComponentType.OVERFLOW_MENU === type) {
              const obj25 = { type: null, id: null, accessibilityLabel: null };
              ({ type: obj3.type, id: obj3.id } = accessory);
              let intl = tmp(tmp2[8]).intl;
              obj25.accessibilityLabel = intl.string(tmp(tmp2[8]).t.asPo8x);
              return obj25;
            } else if (tmp(tmp2[6]).ComponentType.SECTION_V2 === type) {
              let tmp5 = null;
              if (null != accessory.leadingAccessory) {
                const tmp7 = transformToRowGeneratedComponent(message, accessory.leadingAccessory);
                let tmp8 = null;
                if (null != tmp7) {
                  tmp8 = tmp7;
                }
                tmp5 = tmp8;
              }
              let tmp9 = null;
              if (null != accessory.trailingAccessory) {
                const tmp11 = transformToRowGeneratedComponent(message, accessory.trailingAccessory);
                let tmp12 = null;
                if (null != tmp11) {
                  tmp12 = tmp11;
                }
                tmp9 = tmp12;
              }
              let obj = {};
              const merged13 = Object.assign(accessory);
              const components3 = accessory.components;
              const mapped5 = components3.map((item) => {
                const tmp = transformToRowGeneratedComponent(closure_0, item);
                let tmp2 = null;
                if (null != tmp) {
                  tmp2 = tmp;
                }
                return tmp2;
              });
              obj.components = mapped5.filter(tmp(tmp2[5]).isNotNullish);
              obj.leadingAccessory = tmp5;
              obj.trailingAccessory = tmp9;
              obj.errorText = tmp(tmp2[7]).getLayoutComponentErrorText(interaction, message, accessory);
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
    const obj27 = {};
    const merged14 = Object.assign(accessory);
    const tmpResult57 = tmp(tmp2[11]);
    obj27.state = tmp(tmp2[9]).getActionComponentState(interaction, accessory, shouldDisableInteractiveComponents);
    const tmpResult58 = tmp(tmp2[9]);
    obj27.selectedOptions = tmp(tmp2[12]).transformSearchableSelectOptions(initialSnowflakeSelectOptions, guildId);
    const tmpResult59 = tmp(tmp2[12]);
    obj27.placeholder = tmp(tmp2[7]).getSelectPlaceholder(accessory);
    closure_129_0 = accessory;
    closure_129_1 = initialSnowflakeSelectOptions;
    closure_129_2 = (label) => label.label;
    const tmpResult60 = tmp(tmp2[7]);
    const obj28 = {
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
    const tmpResult61 = tmp(tmp2[20]);
    obj28.cheap = tmp(tmp2[7]).getSelectPlaceholder(accessory);
    obj27.accessibilityLabel = tmpResult61.getAccessibilityLabelOrCheapFallbackUnsafe(obj28);
    return obj27;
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
const CheckpointVersions = fn(6136).CheckpointVersions;
let closure_7 = fn(8630).TEXT_DISPLAY_COMPONENT_MARKDOWN_RENDER_OPTIONS;
let obj = { max: Infinity, maxAge: null, updateAgeOnGet: true };
obj.maxAge = 15 * DurationsDefault.Millis.MINUTE;
const importDefaultResult1 = new priv(obj);
let size = fn(2);
let result = size.fileFinishedImporting("modules/messages/native/renderer/transformMessageComponents.tsx");

export default function transformMessageComponents(message, arr) {
  const obj = {
    type: "textDisplayComponent",
    parserState: obj3(8540).getInitialParserStateFromMessage(message.message, closure_7),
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
