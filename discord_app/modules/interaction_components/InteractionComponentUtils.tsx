// discord_app/modules/interaction_components/InteractionComponentUtils.tsx
import LoggerDefault from "../debug/Logger.tsx";
import util from "../../intl/index.native.tsx";
import GlobalUtils from "../../utils/GlobalUtils.tsx";
import v1 from "../../../_runtime/01271_v1.js";
import AvatarUtilsDefault from "../../utils/AvatarUtils.tsx";
import Server from "../../flow/Server.tsx";
import CheckpointConstants from "../checkpoint/CheckpointConstants.tsx";
import interactionCallbackErrorReason from "../interactions/interactionCallbackErrorReason.tsx";
import InteractionTypes from "../../../discord_common/js/shared/shared-constants/InteractionTypes.tsx";
import interactions_InteractionTypes from "../interactions/InteractionTypes.tsx";
import getComponentChildren from "getComponentChildren.tsx";
import MediaTypes from "../media/MediaTypes.tsx";
import InteractionComponentTypes from "InteractionComponentTypes.tsx";
import size from "../../../_runtime/metro/00002__.js";

function flattenComponents(components) {
  const map = new Map();
  while (tmp2 !== undefined) {
    let tmp5 = flattenComponent(map, tmp3);
    continue;
  }
  return map;
}
function flattenComponent(map, id) {
  const result = map.set(id.id, id);
  const componentChildren = getComponentChildren.getComponentChildren(id);
  while (tmp3 !== undefined) {
    let tmp6 = flattenComponent(map, tmp4);
    continue;
  }
  tmp3 = componentChildren[Symbol.iterator]();
}
function findChildComponent(accessory, componentId) {
  const componentChildren = getComponentChildren.getComponentChildren(accessory);
  const iter = componentChildren[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    if (nextResult.id === componentId) {
      iter.return();
      return nextResult;
    } else {
      let tmp6 = findChildComponent(tmp3, componentId);
      if (null != tmp6) {
        iter.return();
        return tmp6;
      }
    }
  }
  return null;
}
function transformComponent(type) {
  function getChildComponent(dependencyMap) {
    const tmp = transformComponent(dependencyMap);
    let tmp2 = null;
    if (null != tmp) {
      tmp2 = tmp;
    }
    return tmp2;
  }
  type = type.type;
  let tmp = getChildComponent;
  let flag = false;
  if (getChildComponent(2122).ComponentType.UNKNOWN !== type) {
    if (tmp(2122).ComponentType.ACTION_ROW !== type) {
      if (tmp(2122).ComponentType.BUTTON !== type) {
        if (tmp(2122).ComponentType.STRING_SELECT !== type) {
          if (tmp(2122).ComponentType.TEXT_INPUT !== type) {
            if (tmp(2122).ComponentType.USER_SELECT !== type) {
              if (tmp(2122).ComponentType.ROLE_SELECT !== type) {
                if (tmp(2122).ComponentType.MENTIONABLE_SELECT !== type) {
                  if (tmp(2122).ComponentType.CHANNEL_SELECT !== type) {
                    if (tmp(2122).ComponentType.SECTION !== type) {
                      if (tmp(2122).ComponentType.TEXT_DISPLAY !== type) {
                        if (tmp(2122).ComponentType.THUMBNAIL !== type) {
                          if (tmp(2122).ComponentType.MEDIA_GALLERY !== type) {
                            if (tmp(2122).ComponentType.FILE !== type) {
                              if (tmp(2122).ComponentType.SEPARATOR !== type) {
                                if (tmp(2122).ComponentType.CONTENT_INVENTORY_ENTRY !== type) {
                                  if (tmp(2122).ComponentType.CONTAINER !== type) {
                                    if (tmp(2122).ComponentType.LABEL !== type) {
                                      if (tmp(2122).ComponentType.FILE_UPLOAD !== type) {
                                        if (tmp(2122).ComponentType.CHECKPOINT_CARD !== type) {
                                          if (tmp(2122).ComponentType.RADIO_GROUP !== type) {
                                            if (tmp(2122).ComponentType.CHECKBOX_GROUP !== type) {
                                              if (tmp(2122).ComponentType.CHECKBOX !== type) {
                                                if (tmp(2122).ComponentType.COLLAPSIBLE !== type) {
                                                  if (tmp(2122).ComponentType.OVERFLOW_MENU !== type) {
                                                    if (tmp(2122).ComponentType.MENU_ACTION_ITEM !== type) {
                                                      flag = false;
                                                    }
                                                  }
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    flag = true;
  }
  if (flag) {
    importDefault = true;
    const type2 = type.type;
    if (tmp(2122).ComponentType.ACTION_ROW === type2) {
      let components = type.components;
      let mapped = components.map(getChildComponent);
      let obj6 = { type: null, id: null, components: null };
      const found = mapped.filter(tmp(1257).isNotNullish);
      obj6.type = tmp(2122).ComponentType.ACTION_ROW;
      obj6.id = type.id;
      obj6.components = found;
      return obj6;
    } else if (tmp(2122).ComponentType.BUTTON === type2) {
      let tmp43;
      if (null != type.emoji) {
        const emoji2 = type.emoji;
        if (typeof getEmoji === "function") {
          let obj7 = { id: null, name: null, animated: null, src: null };
          ({ id: obj32.id, name: obj32.name, animated: obj32.animated } = emoji2);
          let emojiURL;
          if (null != emoji2.id) {
            const obj13 = { id: null, animated: null, size: 48 };
            ({ id: obj34.id, animated: animated2 } = emoji2);
            if (!animated2) {
              animated2 = false;
            }
            obj13.animated = animated2;
            emojiURL = AvatarUtilsDefault.getEmojiURL(obj13);
          }
          obj7.src = emojiURL;
          tmp43 = obj7;
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      }
      const obj20 = {
        type: tmp(2122).ComponentType.BUTTON,
        id: null,
        customId: null,
        style: null,
        disabled: null,
        url: null,
        label: null,
        emoji: null,
        skuId: null,
      };
      ({
        id: obj35.id,
        custom_id: obj35.customId,
        style: obj35.style,
        disabled: obj35.disabled,
        url: obj35.url,
        label: obj35.label,
      } = type);
      obj20.emoji = tmp43;
      obj20.skuId = type.sku_id;
      return obj20;
    } else if (tmp(2122).ComponentType.STRING_SELECT === type2) {
      const obj23 = {
        type: tmp(2122).ComponentType.STRING_SELECT,
        id: null,
        customId: null,
        disabled: null,
        required: null,
        options: null,
        placeholder: null,
        minValues: null,
        maxValues: null,
      };
      ({ id: obj31.id, custom_id: obj31.customId, disabled: obj31.disabled, required: required10 } = type);
      if (required10 == null) {
        required10 = false;
      }
      obj23.required = required10;
      const options = type.options;
      obj23.options = options.map((label) => {
        const obj = {
          type: InteractionComponentTypes.SelectOptionType.STRING,
          label: label.label,
          value: label.value,
          default: label.default,
          description: label.description,
          emoji: null,
        };
        let tmp2;
        if (null != label.emoji) {
          const emoji = label.emoji;
          if (typeof getEmoji === "function") {
            const obj6 = { id: null, name: null, animated: null, src: null };
            ({ id: obj2.id, name: obj2.name, animated: obj2.animated } = emoji);
            let emojiURL;
            if (tmp4) {
              if (null != emoji.id) {
                const obj7 = { id: null, animated: null, size: 48 };
                ({ id: obj4.id, animated } = emoji);
                if (!animated) {
                  animated = false;
                }
                obj7.animated = animated;
                emojiURL = AvatarUtilsDefault.getEmojiURL(obj7);
              }
            }
            obj6.src = emojiURL;
            tmp2 = obj6;
          } else {
            throw new TypeError("Trying to call a non-function");
          }
        }
        obj.emoji = tmp2;
        return obj;
      });
      ({ placeholder: obj31.placeholder, min_values: obj31.minValues, max_values: obj31.maxValues } = type);
      return obj23;
    } else if (tmp(2122).ComponentType.TEXT_INPUT === type2) {
      const obj25 = {
        type: null,
        id: null,
        style: null,
        customId: null,
        label: null,
        value: null,
        placeholder: null,
        disabled: null,
        required: null,
        minLength: null,
        maxLength: null,
      };
      ({
        type: obj30.type,
        id: obj30.id,
        style: obj30.style,
        custom_id: obj30.customId,
        label: obj30.label,
        value: obj30.value,
        placeholder: obj30.placeholder,
        disabled: obj30.disabled,
        required: required9,
      } = type);
      if (required9 == null) {
        required9 = false;
      }
      obj25.required = required9;
      ({ min_length: obj30.minLength, max_length: obj30.maxLength } = type);
      return obj25;
    } else if (tmp(2122).ComponentType.USER_SELECT === type2) {
      const obj36 = {
        type: tmp(2122).ComponentType.USER_SELECT,
        id: null,
        customId: null,
        disabled: null,
        required: null,
        placeholder: null,
        minValues: null,
        maxValues: null,
        defaultValues: null,
      };
      ({ id: obj29.id, custom_id: obj29.customId, disabled: obj29.disabled, required: required8 } = type);
      if (required8 == null) {
        required8 = false;
      }
      obj36.required = required8;
      ({
        placeholder: obj29.placeholder,
        min_values: obj29.minValues,
        max_values: obj29.maxValues,
        default_values: obj29.defaultValues,
      } = type);
      return obj36;
    } else if (tmp(2122).ComponentType.ROLE_SELECT === type2) {
      const obj37 = {
        type: tmp(2122).ComponentType.ROLE_SELECT,
        id: null,
        customId: null,
        disabled: null,
        required: null,
        placeholder: null,
        minValues: null,
        maxValues: null,
        defaultValues: null,
      };
      ({ id: obj28.id, custom_id: obj28.customId, disabled: obj28.disabled, required: required7 } = type);
      if (required7 == null) {
        required7 = false;
      }
      obj37.required = required7;
      ({
        placeholder: obj28.placeholder,
        min_values: obj28.minValues,
        max_values: obj28.maxValues,
        default_values: obj28.defaultValues,
      } = type);
      return obj37;
    } else if (tmp(2122).ComponentType.MENTIONABLE_SELECT === type2) {
      const obj67 = {
        type: tmp(2122).ComponentType.MENTIONABLE_SELECT,
        id: null,
        customId: null,
        disabled: null,
        required: null,
        placeholder: null,
        minValues: null,
        maxValues: null,
        defaultValues: null,
      };
      ({ id: obj27.id, custom_id: obj27.customId, disabled: obj27.disabled, required: required6 } = type);
      if (required6 == null) {
        required6 = false;
      }
      obj67.required = required6;
      ({
        placeholder: obj27.placeholder,
        min_values: obj27.minValues,
        max_values: obj27.maxValues,
        default_values: obj27.defaultValues,
      } = type);
      return obj67;
    } else if (tmp(2122).ComponentType.CHANNEL_SELECT === type2) {
      const obj68 = {
        type: tmp(2122).ComponentType.CHANNEL_SELECT,
        id: null,
        customId: null,
        disabled: null,
        required: null,
        placeholder: null,
        minValues: null,
        maxValues: null,
        channelTypes: null,
        defaultValues: null,
      };
      ({ id: obj26.id, custom_id: obj26.customId, disabled: obj26.disabled, required: required5 } = type);
      if (required5 == null) {
        required5 = false;
      }
      obj68.required = required5;
      ({
        placeholder: obj26.placeholder,
        min_values: obj26.minValues,
        max_values: obj26.maxValues,
        channel_types: obj26.channelTypes,
        default_values: obj26.defaultValues,
      } = type);
      return obj68;
    } else if (tmp(2122).ComponentType.SECTION === type2) {
      const components1 = type.components;
      const mapped1 = components1.map(getChildComponent);
      const found1 = mapped1.filter(tmp(1257).isNotNullish);
      if (0 === found1.length) {
        return null;
      } else {
        let tmp31 = null;
        if (null != type.accessory) {
          const tmp33 = transformComponent(type.accessory);
          let tmp34 = null;
          if (null != tmp33) {
            tmp34 = tmp33;
          }
          tmp31 = tmp34;
        }
        const obj69 = { type: tmp(2122).ComponentType.SECTION, id: type.id, components: found1, accessory: tmp31 };
        return obj69;
      }
    } else if (tmp(2122).ComponentType.TEXT_DISPLAY === type2) {
      const obj70 = { type: tmp(2122).ComponentType.TEXT_DISPLAY, id: null, content: null };
      ({ id: obj24.id, content: obj24.content } = type);
      return obj70;
    } else if (tmp(2122).ComponentType.THUMBNAIL === type2) {
      const obj71 = {
        type: tmp(2122).ComponentType.THUMBNAIL,
        id: type.id,
        media: tmp(6129).toUnfurledMediaItem(type.media),
        description: null,
        spoiler: null,
        size: null,
      };
      ({ description: obj22.description, spoiler: obj22.spoiler, size: obj22.size } = type);
      return obj71;
    } else if (tmp(2122).ComponentType.MEDIA_GALLERY === type2) {
      const obj72 = { type: tmp(2122).ComponentType.MEDIA_GALLERY, id: null, items: null };
      ({ id: obj21.id, items } = type);
      obj72.items = items.map((media) => {
        const obj = {
          media: getChildComponent(dependencyMap[9]).toUnfurledMediaItem(media.media),
          description: null,
          spoiler: null,
        };
        ({ description: obj.description, spoiler: obj.spoiler } = media);
        return obj;
      });
      return obj72;
    } else if (tmp(2122).ComponentType.FILE === type2) {
      const obj73 = {
        type: tmp(2122).ComponentType.FILE,
        id: type.id,
        file: tmp(6129).toUnfurledMediaItem(type.file),
        name: null,
        size: null,
        spoiler: null,
      };
      ({ name: obj19.name, size: obj19.size, spoiler: obj19.spoiler } = type);
      return obj73;
    } else if (tmp(2122).ComponentType.SEPARATOR === type2) {
      const obj74 = { type: tmp(2122).ComponentType.SEPARATOR, id: null, divider: null, spacing: null };
      ({ id: obj18.id, divider } = type);
      if (divider == null) {
        divider = true;
      }
      obj74.divider = divider;
      let SMALL = type.spacing;
      if (SMALL == null) {
        SMALL = tmp(2122).SeparatorSpacingSize.SMALL;
      }
      obj74.spacing = SMALL;
      return obj74;
    } else if (tmp(2122).ComponentType.CONTENT_INVENTORY_ENTRY === type2) {
      let tmp28 = null;
      if (null != type.content_inventory_entry) {
        const obj75 = { type: tmp(2122).ComponentType.CONTENT_INVENTORY_ENTRY, id: null, contentInventoryEntry: null };
        ({ id: obj17.id, content_inventory_entry: obj17.contentInventoryEntry } = type);
        tmp28 = obj75;
      }
      return tmp28;
    } else if (tmp(2122).ComponentType.CONTAINER === type2) {
      const components2 = type.components;
      const mapped2 = components2.map(getChildComponent);
      const obj76 = { type: null, id: null, accentColor: null, spoiler: null, components: null };
      const found2 = mapped2.filter(tmp(1257).isNotNullish);
      obj76.type = tmp(2122).ComponentType.CONTAINER;
      ({ id: obj16.id, accent_color: obj16.accentColor, spoiler: obj16.spoiler } = type);
      obj76.components = found2;
      return obj76;
    } else if (tmp(2122).ComponentType.LABEL === type2) {
      const tmp23 = transformComponent(type.component);
      let tmp25 = null;
      if (null != tmp23) {
        tmp25 = tmp23;
      }
      let tmp26 = null;
      if (null != tmp25) {
        const obj77 = {
          type: tmp(2122).ComponentType.LABEL,
          id: null,
          label: null,
          description: null,
          component: null,
        };
        ({ id: obj15.id, label: obj15.label, description: obj15.description } = type);
        obj77.component = tmp25;
        tmp26 = obj77;
      }
      return tmp26;
    } else if (tmp(2122).ComponentType.FILE_UPLOAD === type2) {
      const obj78 = {
        type: null,
        id: null,
        customId: null,
        disabled: null,
        required: null,
        minValues: null,
        maxValues: null,
        fileTypes: null,
      };
      ({
        type: obj14.type,
        id: obj14.id,
        custom_id: obj14.customId,
        disabled: obj14.disabled,
        required: required4,
      } = type);
      if (required4 == null) {
        required4 = false;
      }
      obj78.required = required4;
      ({ min_values: obj14.minValues, max_values: obj14.maxValues, file_types: obj14.fileTypes } = type);
      return obj78;
    } else if (tmp(2122).ComponentType.CHECKPOINT_CARD === type2) {
      const checkpoint_data = type.checkpoint_data;
      const version = checkpoint_data.version;
      if (CheckpointVersions.V2025 === version) {
        const obj79 = { type: null, id: null, checkpointData: null };
        ({ type: obj12.type, id: obj12.id } = type);
        obj79.checkpointData = tmp(6131).transformCheckpoint2025CardComponent(checkpoint_data);
        let tmp19 = obj79;
        const tmpResult5 = tmp(6131);
      } else {
        tmp19 = null;
        if (tmp17.V2026 === version) {
          const result = tmp(6144).transformCheckpoint2026CardComponent(checkpoint_data);
          let tmp20 = null;
          if (null != result) {
            const obj80 = { type: null, id: null, checkpointData: null };
            ({ type: obj11.type, id: obj11.id } = type);
            obj80.checkpointData = result;
            tmp20 = obj80;
          }
          tmp19 = tmp20;
          const tmpResult6 = tmp(6144);
        }
      }
      return tmp19;
    } else if (tmp(2122).ComponentType.RADIO_GROUP === type2) {
      const obj81 = { type: null, id: null, customId: null, options: null, required: null };
      ({
        type: obj10.type,
        id: obj10.id,
        custom_id: obj10.customId,
        options: obj10.options,
        required: required3,
      } = type);
      if (required3 == null) {
        required3 = false;
      }
      obj81.required = required3;
      return obj81;
    } else if (tmp(2122).ComponentType.CHECKBOX_GROUP === type2) {
      const obj82 = {
        type: null,
        id: null,
        customId: null,
        options: null,
        minValues: null,
        maxValues: null,
        required: null,
      };
      ({
        type: obj9.type,
        id: obj9.id,
        custom_id: obj9.customId,
        options: obj9.options,
        min_values: obj9.minValues,
        max_values: obj9.maxValues,
        required: required2,
      } = type);
      if (required2 == null) {
        required2 = false;
      }
      obj82.required = required2;
      return obj82;
    } else if (tmp(2122).ComponentType.CHECKBOX === type2) {
      ({ type: obj8.type, id: obj8.id, custom_id: obj8.customId, default: obj8.default } = type);
      return { type: null, id: null, customId: null, default: null };
    } else if (tmp(2122).ComponentType.COLLAPSIBLE === type2) {
      const items1 = type.items;
      const obj84 = { type: null, id: null, items: null };
      const mapped3 = items1.map((label) => {
        const obj = { label: label.label, description: label.description, expanded: null, components: null };
        let flag = label.expanded;
        if (flag == null) {
          flag = false;
        }
        obj.expanded = flag;
        const components = label.components;
        const mapped = components.map(getChildComponent);
        obj.components = mapped.filter(GlobalUtils.isNotNullish);
        return obj;
      });
      obj84.type = tmp(2122).ComponentType.COLLAPSIBLE;
      obj84.id = type.id;
      obj84.items = mapped3;
      return obj84;
    } else if (tmp(2122).ComponentType.OVERFLOW_MENU === type2) {
      const groups = type.groups;
      const mapped4 = groups.map((label) => {
        const obj = { label: label.label, components: null };
        const components = label.components;
        const mapped = components.map(getChildComponent);
        obj.components = mapped.filter(GlobalUtils.isNotNullish);
        return obj;
      });
      const found3 = mapped4.filter((components) => components.components.length > 0);
      let tmp13 = null;
      if (0 !== found3.length) {
        const obj85 = { type: tmp(2122).ComponentType.OVERFLOW_MENU, id: type.id, groups: found3 };
        tmp13 = obj85;
      }
      return tmp13;
    } else if (tmp(2122).ComponentType.MENU_ACTION_ITEM === type2) {
      const obj86 = {
        type: tmp(2122).ComponentType.MENU_ACTION_ITEM,
        id: null,
        customId: null,
        disabled: null,
        label: null,
        style: null,
        description: null,
        url: null,
        emoji: null,
      };
      ({
        id: obj2.id,
        custom_id: obj2.customId,
        disabled: obj2.disabled,
        label: obj2.label,
        style: obj2.style,
        description: obj2.description,
        url: obj2.url,
      } = type);
      let tmp9;
      if (null != type.emoji) {
        let emoji = type.emoji;
        if (typeof getEmoji === "function") {
          const obj87 = { id: null, name: null, animated: null, src: null };
          ({ id: obj3.id, name: obj3.name, animated: obj3.animated } = emoji);
          let emojiURL1;
          if (null != emoji.id) {
            const obj88 = { id: null, animated: null, size: 48 };
            ({ id: obj5.id, animated } = emoji);
            if (!animated) {
              animated = false;
            }
            obj88.animated = animated;
            emojiURL1 = AvatarUtilsDefault.getEmojiURL(obj88);
          }
          obj87.src = emojiURL1;
          tmp9 = obj87;
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      }
      obj86.emoji = tmp9;
      return obj86;
    } else if (tmp(2122).ComponentType.COLOR_PICKER === type2) {
      let obj = { type: null, id: null, customId: null, required: null, default: null };
      ({ type: obj.type, id: obj.id, custom_id: obj.customId, required } = type);
      if (required == null) {
        required = false;
      }
      obj.required = required;
      obj.default = type.default;
      return obj;
    } else {
      logger.warn("transformComponent: Unknown component type", type.type);
      return null;
    }
  } else {
    return null;
  }
}
const CheckpointVersions = CheckpointConstants.CheckpointVersions;
const logger = new LoggerDefault("InteractionComponentUtils");
function getEmoji(arg0, arg1) {}
let result = size.fileFinishedImporting("modules/interaction_components/InteractionComponentUtils.tsx");

export function getLayoutComponentErrorText(interaction, message, accessory) {
  let interactionType;
  if (interaction != null) {
    interactionType = interaction.data.interactionType;
  }
  let fitPBS = dependencyMap;
  let componentId = null;
  if (interactionType === InteractionTypes.InteractionTypes.MESSAGE_COMPONENT) {
    state = undefined;
    if (interaction != null) {
      state = interaction.state;
    }
    componentId = null;
    if (state === interactions_InteractionTypes.InteractionState.FAILED) {
      componentId = interaction.data.componentId;
    }
  }
  let tmp5 = null;
  if (null != componentId) {
    tmp5 = findChildComponent(accessory, componentId);
  }
  if (null != tmp5) {
    let interactionError;
    if (message != null) {
      interactionError = message.interactionError;
    }
    if (interactionError != null) {
      return interactionError;
    } else {
      let errorCode;
      if (interaction != null) {
        errorCode = interaction.errorCode;
      }
      if (429 === errorCode) {
        const intl2 = util.intl;
        fitPBS = util.t.fitPBS;
        let stringResult = intl2.string(fitPBS);
      } else {
        let reasonCode;
        if (interaction != null) {
          reasonCode = interaction.reasonCode;
        }
        if (null == reasonCode) {
          const intl = util.intl;
          stringResult = intl.string(util.t.VCsUJu);
        } else {
          stringResult = interactionCallbackErrorReason.interactionCallbackErrorReason(
            interaction.reasonCode,
            interaction.data.applicationId,
          );
          const tmp2Result = interactionCallbackErrorReason;
        }
      }
    }
  }
}
export function getSelectPlaceholder(placeholder) {
  placeholder = placeholder.placeholder;
  if (placeholder == null) {
    const intl = util.intl;
    placeholder = intl.string(util.t.Otr6W2);
  }
  return placeholder;
}
export function canSelectBeEmpty(value, modal) {
  if ("modal" === modal) {
    let tmp2 = !value.required;
  } else {
    tmp2 = 0 === tmp;
  }
  return tmp2;
}
export { flattenComponents };
export { findChildComponent };
export function getAllTextDisplayContent(components) {
  const obj = flattenComponents(components);
  const found = Array.from(flattenComponents(components).values()).filter(
    (type) => type.type === Server.ComponentType.TEXT_DISPLAY,
  );
  const mapped = found.map((content) => content.content);
  const joined = mapped.join("\n");
  let tmp2 = null;
  if ("" !== joined) {
    tmp2 = joined;
  }
  return tmp2;
}
export function getFirstInteractionComponentMedia(components) {
  const values = flattenComponents(components).values();
  const iter = values[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    if (nextResult.type === Server.ComponentType.MEDIA_GALLERY) {
      let first = tmp3.items[0];
      let tmp14 = first;
      if (null == first) {
        continue;
      } else {
        let tmp4Result = MediaTypes;
        let unfurledMediaItemType = tmp4Result.getUnfurledMediaItemType(tmp14.media);
        if ("INVALID" !== unfurledMediaItemType) {
          let obj2 = {};
          let merged = Object.assign(tmp14.media);
          obj2.type = tmp17;
          obj2.alt = tmp14.description;
          iter.return();
          return obj2;
        }
      }
    } else if (tmp3.type === Server.ComponentType.THUMBNAIL) {
      let tmp4Result2 = MediaTypes;
      let unfurledMediaItemType1 = tmp4Result2.getUnfurledMediaItemType(tmp3.media);
      if ("INVALID" !== unfurledMediaItemType1) {
        let obj3 = {};
        let merged1 = Object.assign(tmp3.media);
        obj3.type = tmp25;
        obj3.alt = tmp3.description;
        iter.return();
        return obj3;
      }
    }
    continue;
  }
  return null;
}
export function getParents(components, value) {
  closure_0 = value;
  function search(components) {
    items = arg1;
    if (arg1 === undefined) {
      items = [];
    }
    const iter = components[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp2 = nextResult;
      let obj = getComponentChildren;
      let componentChildren = obj.getComponentChildren(nextResult);
      let tmp5 = componentChildren;
      if (componentChildren.some((id) => id.id === id.id)) {
        let items1 = [tmp2];
        let arraySpreadResult = HermesBuiltin.arraySpread(items, 1);
        iter.return();
        return items1;
      } else {
        let items2 = [tmp2];
        let arraySpreadResult2 = HermesBuiltin.arraySpread(items, 1);
        let tmp12 = search(tmp5, items2);
        if (null != tmp12) {
          iter.return();
          return tmp12;
        }
      }
    }
    return null;
  }
  return search(components);
}
export function isActionComponent(type) {
  type = type.type;
  if (Server.ComponentType.BUTTON !== type) {
    if (Server.ComponentType.STRING_SELECT !== type) {
      if (Server.ComponentType.TEXT_INPUT !== type) {
        if (Server.ComponentType.USER_SELECT !== type) {
          if (Server.ComponentType.ROLE_SELECT !== type) {
            if (Server.ComponentType.MENTIONABLE_SELECT !== type) {
              if (Server.ComponentType.CHANNEL_SELECT !== type) {
                if (Server.ComponentType.FILE_UPLOAD !== type) {
                  if (Server.ComponentType.RADIO_GROUP !== type) {
                    if (Server.ComponentType.CHECKBOX_GROUP !== type) {
                      if (Server.ComponentType.CHECKBOX !== type) {
                        if (Server.ComponentType.MENU_ACTION_ITEM !== type) {
                          if (Server.ComponentType.COLOR_PICKER !== type) {
                            if (Server.ComponentType.ACTION_ROW !== type) {
                              if (Server.ComponentType.SECTION !== type) {
                                if (Server.ComponentType.TEXT_DISPLAY !== type) {
                                  if (Server.ComponentType.THUMBNAIL !== type) {
                                    if (Server.ComponentType.MEDIA_GALLERY !== type) {
                                      if (Server.ComponentType.FILE !== type) {
                                        if (Server.ComponentType.SEPARATOR !== type) {
                                          if (Server.ComponentType.CONTENT_INVENTORY_ENTRY !== type) {
                                            if (Server.ComponentType.CONTAINER !== type) {
                                              if (Server.ComponentType.LABEL !== type) {
                                                if (Server.ComponentType.CHECKPOINT_CARD !== type) {
                                                  if (Server.ComponentType.COLLAPSIBLE !== type) {
                                                    const OVERFLOW_MENU = Server.ComponentType.OVERFLOW_MENU;
                                                  }
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                            return false;
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  return true;
}
export function makeComponentUploadId(containerId) {
  const obj = { type: "component-upload", containerId, uniqueId: null };
  let randomUUIDResult;
  if (randomUUID != null) {
    randomUUIDResult = randomUUID();
  }
  if (randomUUIDResult == null) {
    randomUUIDResult = v1.v4();
  }
  obj.uniqueId = randomUUIDResult;
  return JSON.stringify(obj);
}
export function deserializeComponentUploadId(id) {
  try {
    const _JSON = JSON;
    const parsed = JSON.parse(id);
    let type;
    if (parsed != null) {
      type = parsed.type;
    }
    let tmp7 = null;
    if ("component-upload" === type) {
      tmp7 = null;
      if (typeof tmp4.containerId === "string") {
        tmp7 = null;
        if (typeof tmp4.uniqueId === "string") {
          tmp7 = parsed;
        }
      }
    }
    return tmp7;
  } catch (err) {
    return null;
  }
}
export function getFileUploadComponentSubtitle(minValues, maxValues, types, formatSizeResult) {
  if (null != types) {
    if (minValues <= 1) {
      const intl4 = util.intl;
      const obj2 = { maxValues, types, maxSize: formatSizeResult };
      intl4.format(util.t.QLrHJG, obj2);
    }
    if (minValues === maxValues) {
      const intl6 = util.intl;
      const obj3 = { minValues, types, maxSize: formatSizeResult };
      let formatResult1 = intl6.format(util.t.Xp4xMV, obj3);
    } else {
      const intl5 = util.intl;
      const obj4 = { minValues, maxValues, types, maxSize: formatSizeResult };
      formatResult1 = intl5.format(util.t["05AyNA"], obj4);
    }
  } else if (minValues > 1) {
    if (minValues === maxValues) {
      const intl3 = util.intl;
      const obj5 = { minValues, maxSize: formatSizeResult };
      let formatResult2 = intl3.format(util.t.SAr31z, obj5);
    } else {
      const intl2 = util.intl;
      const obj6 = { minValues, maxValues, maxSize: formatSizeResult };
      formatResult2 = intl2.format(util.t["ZG+3Ck"], obj6);
    }
  } else {
    const intl = util.intl;
    const obj = { maxValues, maxSize: formatSizeResult };
    return intl.format(util.t.tyxwW1, obj);
  }
}
export function transformComponents(arr) {
  const mapped = arr.map(transformComponent);
  return mapped.filter((item) => null != item);
}
export function getOverflowMenuComponentActionSheetKey(messageId, id) {
  return "OverflowMenuComponentActionSheet:" + messageId + ":" + id;
}
