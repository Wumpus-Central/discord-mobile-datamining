// discord_app/modules/markup/MarkupReactRules.native.tsx
import SnowflakeUtilsDefault from "../../utils/SnowflakeUtils.tsx";
import nativeDefault from "../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../intl/index.native.tsx";
import URLUtilsDefault from "../../utils/URLUtils.tsx";
import asyncRequireImpl from "../../../_runtime/02128_asyncRequireImpl.js";
import RootNavigationRef from "../main_tabs_v2/RootNavigationRef.native.tsx";
import AlertActionCreatorsDefault from "../../actions/AlertActionCreators.tsx";
import ActionSheetActionCreatorsDefault from "../action_sheet/native/ActionSheetActionCreators.tsx";
import Text_Text from "../../design/components/Text/native/Text.tsx";
import Spoiler from "native/Spoiler.tsx";
import transitionToChannel from "../routing/transitionToChannel.tsx";
import LinkUtils from "../links/LinkUtils.tsx";
import ModalActionCreatorsDefault from "../../actions/ModalActionCreators.tsx";
import showUserProfileActionSheetDefault from "../user_profile/native/showUserProfileActionSheet.tsx";
import LinkingDefault from "../../lib/native/Linking.tsx";
import ToastUtils from "../toast/native/ToastUtils.tsx";
import FastImageDefault from "../../components_native/common/FastImage.tsx";
import MarkupRulesUtils from "MarkupRulesUtils.tsx";
import ClipboardUtils from "../../utils/ClipboardUtils.native.tsx";
import MobileCodeHighlighter from "../syntax_highlighting/native/MobileCodeHighlighter.tsx";
import MarkupInlineChannelMentionRules2 from "native/MarkupInlineChannelMentionRules.tsx";
import TimestampDefault from "Timestamp.native.tsx";
import showEmojiActionSheetDefault from "../messages/native/emoji/showEmojiActionSheet.tsx";
import openStaticChannelRouteDefault from "../channel/native/openStaticChannelRoute.tsx";
import showLongPressURLActionSheetDefault from "../links/native/showLongPressURLActionSheet.tsx";
import MarkupReactCommandRuleDefault from "native/MarkupReactCommandRule.tsx";
import noop from "../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../a11y/AccessibilityStore.tsx";
import ChannelStore from "../../stores/ChannelStore.tsx";
import GuildRoleStore from "../../stores/GuildRoleStore.tsx";

const SpoilerDefault = Spoiler;

require = fn;
class MarkupText {
  constructor(arg0) {
    str = global.color;
    if (str === undefined) {
      str = "text-default";
    }
    str2 = global.variant;
    if (str2 === undefined) {
      str2 = "body-sm/medium";
    }
    tmp = null;
    merged = Object.assign(global, Object.assign({ children: 0, color: 0, variant: 0 }));
    tmp3 = closure_0;
    tmp4 = closure_2;
    if (closure_3.useContext(closure_0(closure_2[10]).SpoilerHiddenContext)) {
      obj = {
        style: null,
        onPress: "backgroundColor",
        onLongPress: "typeName",
        accessibilityRole: "fileFinishedImporting",
      };
      items = [,];
      items[0] = merged.style;
      tmp5 = closure_14;
      items[1] = closure_14.spoilerHiddenText;
      obj.style = items;
      tmp = obj;
    }
    obj1 = { variant: str2, color: str };
    merged1 = Object.assign(merged);
    merged2 = Object.assign(tmp);
    obj1.children = global.children;
    return jsx(tmp3(tmp4[11]).Text, obj1);
  }
}
function MarkupLink(arg0) {
  ({ state, node } = arg0);
  ({ output, styles } = arg0);
  let str = state.linkVariant;
  if (str == null) {
    str = "body-sm/medium";
  }
  let link = styles.link;
  if (link == null) {
    link = tmp.link;
  }
  let obj = {
    variant: str,
    accessibilityRole: "link",
    style: link,
    onPress(stopPropagation) {
      const target = node.target;
      let tmp = null;
      if (typeof target === "string") {
        const url = URLUtilsDefault.safeParseWithQuery(target);
        let formatResult = null;
        if (null != url) {
          formatResult = null;
          if (null != url.protocol) {
            formatResult = null;
            if (null != url.hostname) {
              formatResult = URLUtilsDefault.format(url);
              const tmp9Result = URLUtilsDefault;
            }
          }
        }
        tmp = formatResult;
      }
      node = tmp;
      if (null != tmp) {
        stopPropagation.stopPropagation();
        const obj = {
          href: tmp,
          onConfirm() {
            return LinkingDefault.openURL(formatResult);
          },
          trusted() {
            return node(12502).isLinkTrusted(formatResult);
          },
        };
        node(8152).handleClick(obj);
        const obj2 = node(8152);
      }
    },
    onLongPress(stopPropagation) {
      const target = node.target;
      let tmp = null;
      if (typeof target === "string") {
        const url = URLUtilsDefault.safeParseWithQuery(target);
        let formatResult = null;
        if (null != url) {
          formatResult = null;
          if (null != url.protocol) {
            formatResult = null;
            if (null != url.hostname) {
              formatResult = URLUtilsDefault.format(url);
            }
          }
        }
        tmp = formatResult;
      }
      if (null != tmp) {
        stopPropagation.stopPropagation();
        const obj2 = { urlString: tmp };
        showLongPressURLActionSheetDefault(obj2);
      }
    },
    children: null,
  };
  tmp = closure_16();
  let obj3 = {};
  const merged = Object.assign(state);
  obj3.inLink = true;
  obj.children = node(7013).smartOutput(node, output, obj3);
  return closure_12(MarkupText, obj, state.key);
}
function MarkupMention(styles) {
  ({ roleStyle, state, node } = styles);
  styles = styles.styles;
  roleId = undefined;
  closure_3 = undefined;
  ({ userId, roleId } = node);
  const guildId = node.guildId;
  let tmp2 = null != guildId;
  if (tmp2) {
    tmp2 = null != roleId;
  }
  closure_3 = tmp2;
  const tmp = closure_16();
  items = [GuildRoleStore];
  const items1 = [guildId, roleId, tmp2];
  const stateFromStores = node(guildId[30]).useStateFromStores(
    items,
    () => {
      let role = null;
      if (closure_3) {
        role = GuildRoleStore.getRole(guildId, roleId);
      }
      return role;
    },
    items1,
  );
  let colorString;
  if (stateFromStores != null) {
    colorString = stateFromStores.colorString;
  }
  if (colorString == null) {
    colorString = null;
  }
  let colorStrings;
  if (stateFromStores != null) {
    colorStrings = stateFromStores.colorStrings;
  }
  if (colorStrings == null) {
    colorStrings = null;
  }
  let mention = styles.mention;
  if (mention == null) {
    mention = tmp.mention;
  }
  let tmp8 = tmp2;
  if (tmp2) {
    tmp8 = null != colorString;
  }
  if (tmp8) {
    tmp8 = "username" === roleStyle;
  }
  if (tmp8) {
    let obj2 = { color: colorString, backgroundColor: null };
    const mention2 = styles.mention;
    let backgroundColor;
    if (mention2 != null) {
      backgroundColor = mention2.backgroundColor;
    }
    if (backgroundColor == null) {
      backgroundColor = node(tmp4[31]).hexWithOpacity(colorString, 0.1);
      const tmp3Result = node(tmp4[31]);
    }
    obj2.backgroundColor = backgroundColor;
    mention = obj2;
  }
  let obj = node(guildId[30]);
  const processColorStringsArray = node(guildId[32]).useProcessColorStringsArray(colorStrings);
  const tmp3Result4 = node(guildId[32]);
  let str2 = "button";
  const isRoleStyleAndRoleColorsEligibleForERC = node(guildId[32]).useIsRoleStyleAndRoleColorsEligibleForERC(
    guildId,
    userId,
    roleStyle,
    processColorStringsArray,
  );
  if (state.noStyleAndInteraction) {
    str2 = "text";
  }
  let fn;
  if (!state.noStyleAndInteraction) {
    fn = () => {
      if (null != node.roleId) {
        if (null != node.guildId) {
          const obj5 = ActionSheetActionCreatorsDefault;
          const obj3 = { guildId: null, roleId: null, channelId: null };
          ({ guildId: obj6.guildId, roleId: obj6.roleId, channelId: obj6.channelId } = node);
          obj5.openLazy(asyncRequireImpl(12622, dependencyMap.paths), "RoleMembersActionSheet", obj3, "stack");
        }
      }
      if ("@everyone" === node.roleName) {
        if (null != node.guildId) {
          const obj2 = ActionSheetActionCreatorsDefault;
          const tmp12 = asyncRequireImpl(12622, dependencyMap.paths);
          const obj8 = {
            guildId: node.guildId,
            roleId: SnowflakeUtilsDefault.castGuildIdAsEveryoneGuildRoleId(node.guildId),
            channelId: node.channelId,
          };
          obj2.openLazy(tmp12, "RoleMembersActionSheet", obj8, "stack");
        }
      }
      ({ userId, channelId } = node);
      if (null != userId) {
        const obj = { userId, channelId };
        showUserProfileActionSheetDefault(obj);
      } else {
        const obj11 = { title: null, body: null, confirmText: null };
        const intl = util.intl;
        obj11.title = intl.string(util.t.r0DLNm);
        const intl2 = util.intl;
        obj11.body = intl2.string(util.t.Fqqbhg);
        const intl3 = util.intl;
        obj11.confirmText = intl3.string(util.t.BddRzS);
        AlertActionCreatorsDefault.show(obj11);
      }
    };
  }
  let obj3 = {
    accessibilityRole: str2,
    style: mention,
    color: null,
    gradientColors: null,
    onPress: null,
    children: null,
  };
  let textColor;
  if (state != null) {
    textColor = state.textColor;
  }
  obj3.color = textColor;
  let tmp15;
  if (tmp2) {
    if (isRoleStyleAndRoleColorsEligibleForERC) {
      tmp15 = processColorStringsArray;
    }
  }
  obj3.gradientColors = tmp15;
  obj3.onPress = fn;
  if (tmp2) {
    tmp2 = "dot" === roleStyle;
  }
  if (tmp2) {
    let obj4 = { guildId, color: colorString, colors: colorStrings, size: "small" };
    tmp2 = closure_12(node(tmp4[23]).RoleDot, obj4);
  }
  const items2 = [tmp2];
  const tmp3Result5 = node(guildId[32]);
  items2[1] = node(guildId[29]).smartOutput(node, styles.output, state);
  obj3.children = items2;
  return closure_13(MarkupText, obj3, state.key);
}
function MarkupBlockQuote(state) {
  state = state.state;
  ({ styles, node, output } = state);
  let blockQuote = styles.blockQuote;
  if (blockQuote == null) {
    blockQuote = closure_16().blockQuote;
  }
  const obj = { style: blockQuote, color: null, children: null };
  let textColor;
  if (state != null) {
    textColor = state.textColor;
  }
  obj.color = textColor;
  obj.children = MarkupRulesUtils.smartOutput(node, output, state);
  return application_id(MarkupText, obj, state.key);
}
function MarkupInlineCode(arg0) {
  ({ state, node } = arg0);
  ({ styles, output } = arg0);
  const noStyleAndInteraction = state.noStyleAndInteraction;
  let tmp4 = !noStyleAndInteraction;
  if (!noStyleAndInteraction) {
    tmp4 = !state.inLink;
  }
  let str = "text";
  if (tmp4) {
    str = "button";
  }
  let inlineCode = styles.inlineCode;
  if (inlineCode == null) {
    inlineCode = tmp3.inlineCode;
  }
  style = {};
  const merged = Object.assign(inlineCode);
  if (state.inLink) {
    delete tmp2[tmp];
  }
  let obj2 = { accessibilityRole: str, style, color: null, variant: null, onPress: null, children: null };
  let textColor;
  if (state != null) {
    textColor = state.textColor;
  }
  obj2.color = textColor;
  obj2.variant = state.textVariant;
  let fn;
  if (tmp4) {
    fn = () => {
      const content = node.content;
      if (typeof content === "string") {
        ClipboardUtils.copy(content);
        const result = ToastUtils.presentCopiedToClipboard();
      }
    };
  }
  obj2.onPress = fn;
  tmp3 = closure_16();
  obj2.children = node(7013).smartOutput(node, output, state);
  return closure_12(MarkupText, obj2, state.key);
}
function MarkupCodeBlock(arg0) {
  ({ state, node } = arg0);
  highlightSpans = undefined;
  let linearHighlightLanguage;
  let mobileGrammarsLoaded;
  ({ styles, output } = arg0);
  ({ content, lang, highlightSpans } = node);
  let str = "";
  const context = mobileGrammarsLoaded.useContext(highlightSpans(linearHighlightLanguage[10]).SpoilerHiddenContext);
  if (typeof content === "string") {
    str = content;
  }
  let tmp = closure_16();
  linearHighlightLanguage = undefined;
  if (!context) {
    linearHighlightLanguage = tmp2Result.useLinearHighlightLanguage("syntax_highlighting_markup", lang, str);
  }
  tmp2Result = highlightSpans(linearHighlightLanguage[37]);
  mobileGrammarsLoaded = highlightSpans(linearHighlightLanguage[37]).useMobileGrammarsLoaded();
  items = [mobileGrammarsLoaded, linearHighlightLanguage];
  const effect = obj.useEffect(() => {
    if (!tmp) {
      const mobileGrammars = MobileCodeHighlighter.loadMobileGrammars();
    }
    tmp = null == linearHighlightLanguage || mobileGrammarsLoaded;
  }, items);
  const items1 = [mobileGrammarsLoaded, linearHighlightLanguage, highlightSpans, str];
  const memo = obj.useMemo(() => {
    if (null != linearHighlightLanguage) {
      if (mobileGrammarsLoaded) {
        let tmp3 = highlightSpans;
        if (undefined === highlightSpans) {
          let highlightMobileCodeResult;
          if (obj.shipsLinearGrammar(linearHighlightLanguage)) {
            highlightMobileCodeResult = MobileCodeHighlighter.highlightMobileCode(linearHighlightLanguage, str);
            const tmp4Result = MobileCodeHighlighter;
          }
          tmp3 = highlightMobileCodeResult;
          obj = MobileCodeHighlighter;
        }
        return tmp3;
      }
    }
  }, items1);
  let codeBlock = styles.codeBlock;
  if (codeBlock == null) {
    codeBlock = tmp.codeBlock;
  }
  const obj2 = { style: codeBlock, color: null, children: null };
  let textColor;
  if (state != null) {
    textColor = state.textColor;
  }
  obj2.color = textColor;
  if (null != memo) {
    const obj3 = { text: str, spans: memo };
    let smartOutputResult = closure_12(tmp2(tmp3[38]).HighlightedCodeText, obj3);
  } else {
    smartOutputResult = tmp2(tmp3[29]).smartOutput(node, output, state);
    const tmp2Result4 = tmp2(tmp3[29]);
  }
  const items2 = [smartOutputResult, "\n"];
  obj2.children = items2;
  return closure_13(MarkupText, obj2, state.key);
}
function MarkupCustomEmoji(styles) {
  ({ state, node } = styles);
  const AnimateEmoji = node(5224).AnimateEmoji;
  const setting = AnimateEmoji.useSetting();
  const obj = node(504);
  items = [AccessibilityStore];
  const stateFromStores = obj.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  if (typeof node.src === "string") {
    if ("" !== node.src) {
      let emoji = styles.styles.emoji;
      if (emoji == null) {
        emoji = obj.emoji;
      }
      const items1 = [emoji, , ,];
      let tmp6 = null;
      if (typeof state.customEmojiSize === "number") {
        const size = { width: null, height: null };
        ({ customEmojiSize: obj7.width, customEmojiSize: obj7.height } = state);
        tmp6 = size;
      }
      items1[1] = tmp6;
      let tmp7 = null;
      if (typeof state.customEmojiWidth === "number") {
        const obj2 = { width: state.customEmojiWidth, resizeMode: "contain" };
        tmp7 = obj2;
      }
      items1[2] = tmp7;
      const items2 = [];
      if (typeof state.customEmojiOffsetX === "number") {
        const obj3 = { translateX: state.customEmojiOffsetX };
        items2.push(obj3);
      }
      if (typeof state.customEmojiOffsetY === "number") {
        const obj4 = { translateY: state.customEmojiOffsetY };
        items2.push(obj4);
      }
      if (typeof state.customEmojiScale === "number") {
        const obj5 = { scale: state.customEmojiScale };
        items2.push(obj5);
      }
      let tmp8 = null;
      if (items2.length > 0) {
        const obj6 = { transform: items2 };
        tmp8 = obj6;
      }
      const obj8 = { style: null, source: null, enableAnimation: null };
      items1[3] = tmp8;
      obj8.style = items1;
      const obj9 = { uri: node.src };
      obj8.source = obj9;
      let tmp9 = !stateFromStores;
      if (!stateFromStores) {
        tmp9 = setting;
      }
      obj8.enableAnimation = tmp9;
      const tmp15Result = closure_12(FastImageDefault, obj8, state.key);
      let tmp15Result2 = tmp15Result;
      if (state.enableEmojiInteraction) {
        tmp15Result2 = tmp15Result;
        if (!state.noStyleAndInteraction) {
          tmp15Result2 = tmp15Result;
          if (!state.inLink) {
            let str = state.textVariant;
            if (str == null) {
              str = "text-sm/medium";
            }
            const obj10 = {
              variant: str,
              color: "none",
              accessibilityRole: "button",
              accessibilityLabel: node.alt,
              onPress(stopPropagation) {
                stopPropagation.stopPropagation();
                showEmojiActionSheetDefault({ id: node.id, alt: node.alt, src: node.src });
              },
              children: tmp15Result,
            };
            tmp15Result2 = closure_12(node(5923).Text, obj10);
          }
        }
      }
      return tmp15Result2;
    }
  }
  let textColor;
  if (state != null) {
    textColor = state.textColor;
  }
  return closure_12(MarkupText, { color: textColor, children: node.alt }, state.key);
}
function MarkupChannelMention(state) {
  state = state.state;
  const node = state.node;
  const output = state.output;
  ({ styles, variants } = state);
  const tmp = closure_16();
  let str = "button";
  if (state.noStyleAndInteraction) {
    str = "text";
  }
  let obj = {};
  const merged = Object.assign(state);
  obj.textColor = "mention-foreground";
  let str2 = variants.channelMentionText;
  if (str2 == null) {
    str2 = "body-xs/medium";
  }
  let obj2 = { variant: str2, style: tmp.channelMentionText, children: null };
  let outputResult = null;
  if (null != node.inContent) {
    outputResult = output(node.inContent, obj);
  }
  items = [outputResult, ,];
  if (null == node.inContent) {
    items[1] = null;
    items[2] = tmp4(7013).smartOutput(node, output, obj);
    obj2.children = items;
    const tmp3Result = closure_13(state(5923).Text, obj2, state.key);
    let tmp14Result = tmp3Result;
    if (!state.disablePressableChannelMention) {
      const obj3 = { accessibilityRole: str, style: null, pointerEvents: null, onPress: null, children: null };
      let channelMention = styles.channel;
      if (channelMention == null) {
        channelMention = tmp.channelMention;
      }
      const items1 = [channelMention];
      let tmp16 = null;
      if (null != state.mentionPillOffsetY) {
        let obj4 = { transform: null };
        let obj5 = { translateY: state.mentionPillOffsetY };
        const items2 = [obj5];
        obj4.transform = items2;
        tmp16 = obj4;
      }
      items1[1] = tmp16;
      obj3.style = items1;
      let str3 = "auto";
      if (state.noStyleAndInteraction) {
        str3 = "none";
      }
      obj3.pointerEvents = str3;
      obj3.onPress = function onPress() {
        if (!state.noStyleAndInteraction) {
          ({ channelId, messageId } = node);
          if (null != channelId) {
            if (null != messageId) {
              transitionToChannel.transitionToMessage(channelId, messageId);
            } else {
              const channel = ChannelStore.getChannel(channelId);
              let isGuildVocalResult;
              if (channel != null) {
                isGuildVocalResult = channel.isGuildVocal();
              }
              if (isGuildVocalResult) {
                if (obj.canViewChannel(channel)) {
                  if (tmp3) {
                    const rootNavigationRef = RootNavigationRef.getRootNavigationRef();
                    if (rootNavigationRef != null) {
                      rootNavigationRef.goBack();
                    }
                  }
                  if (tmp4) {
                    ModalActionCreatorsDefault.pop();
                  }
                }
                obj = LinkUtils;
              }
              transitionToChannel.transitionToChannel(channelId);
            }
          }
        }
        return null;
      };
      obj3.children = tmp3Result;
      tmp14Result = closure_12(closure_5, obj3, state.key);
    }
    return tmp14Result;
  } else {
    const obj6 = { themedColor: node(575).colors.MENTION_FOREGROUND, style: null, source: null, size: null };
    const fontScale = closure_4.getFontScale();
    if (fontScale < 1.25) {
      let size = { width: 8, height: 8 };
    } else {
      size = fontScale < 2 ? { width: 12, height: 12 } : { width: 16, height: 16 };
    }
    obj6.style = size;
    obj6.source = node(12454);
    obj6.size = tmp4(1189).Icon.Sizes.CUSTOM;
    closure_12(tmp4(1189).ThemedIcon, obj6);
  }
}
function MarkupStaticRouteLink(state) {
  state = state.state;
  const node = state.node;
  ({ output, styles, variants } = state);
  let tmp = closure_16();
  let SignPostIcon = state(16435).SignPostIcon;
  const channelId = node.channelId;
  if (StaticChannelId.GUILD_HOME !== channelId) {
    if (StaticChannelId.SERVER_GUIDE !== channelId) {
      if (StaticChannelId.CHANNEL_BROWSER !== channelId) {
        if (StaticChannelId.CUSTOMIZE_COMMUNITY !== channelId) {
          if (StaticChannelId.LINKED_ROLES === channelId) {
            SignPostIcon = tmp2(6128).LinkIcon;
          }
        }
      }
      SignPostIcon = tmp2(16437).ChannelListMagnifyingGlassIcon;
    }
    let str = "button";
    if (state.noStyleAndInteraction) {
      str = "text";
    }
    let str2 = variants.channelMentionText;
    if (str2 == null) {
      str2 = "body-xs/medium";
    }
    let obj = { variant: str2, style: tmp.channelMentionText, children: null };
    const obj2 = { style: obj.staticRouteLinkIcon, children: null };
    const obj3 = { color: node(575).colors.MENTION_FOREGROUND, size: null };
    const fontScale = closure_4.getFontScale();
    let str3 = "xxs";
    if (fontScale >= 1) {
      let str4 = "sm";
      if (fontScale < 1.25) {
        str4 = "xs";
      }
      str3 = str4;
    }
    obj3.size = str3;
    obj2.children = closure_12(SignPostIcon, obj3);
    items = [closure_12(closure_6, obj2), tmp2(7013).smartOutput(node, output, state)];
    obj.children = items;
    const tmp5Result = closure_13(tmp2(5923).Text, obj, state.key);
    if (state.disablePressableChannelMention) {
      return tmp5Result;
    } else {
      let channelMention = styles.channel;
      if (channelMention == null) {
        channelMention = tmp.channelMention;
      }
      const items1 = [channelMention];
      let tmp14 = null;
      if (null != state.mentionPillOffsetY) {
        const obj4 = { transform: null };
        const obj5 = { translateY: state.mentionPillOffsetY };
        const items2 = [obj5];
        obj4.transform = items2;
        tmp14 = obj4;
      }
      items1[1] = tmp14;
      if (null == node.guildId) {
        const obj6 = { style: items1, children: tmp5Result };
        let tmp7Result = closure_12(closure_6, obj6, state.key);
      } else {
        const obj7 = { accessibilityRole: str, style: items1, pointerEvents: null, onPress: null, children: null };
        let str5 = "auto";
        if (state.noStyleAndInteraction) {
          str5 = "none";
        }
        obj7.pointerEvents = str5;
        obj7.onPress = function onPress() {
          let tmp = null;
          if (!state.noStyleAndInteraction) {
            const obj = { guildId: null, staticRoute: null, itemId: null };
            ({ guildId: obj.guildId, channelId: obj.staticRoute, itemId: obj.itemId } = node);
            tmp = openStaticChannelRouteDefault(obj);
          }
          return tmp;
        };
        obj7.children = tmp5Result;
        tmp7Result = closure_12(closure_5, obj7, state.key);
      }
      return tmp7Result;
    }
    const tmp2Result = tmp2(7013);
  }
  SignPostIcon = tmp2(16435).SignPostIcon;
}
function MarkupAttachmentLink(state) {
  state = state.state;
  const node = state.node;
  ({ output, styles, variants } = state);
  const tmp = closure_16();
  let str = "button";
  if (state.noStyleAndInteraction) {
    str = "text";
  }
  let str2 = variants.channelMentionText;
  if (str2 == null) {
    str2 = "body-xs/medium";
  }
  let obj = { variant: str2, style: tmp.channelMentionText, children: null };
  const obj2 = { themedColor: node(575).colors.MENTION_FOREGROUND, source: node(16439), size: null };
  const fontScale = closure_4.getFontScale();
  if (fontScale < 1) {
    let SMALL = tmp3(1189).Icon.Sizes.EXTRA_SMALL_10;
  } else if (fontScale < 1.25) {
    SMALL = tmp3(1189).Icon.Sizes.EXTRA_SMALL;
  } else {
    SMALL = tmp3(1189).Icon.Sizes.SMALL;
  }
  obj2.size = SMALL;
  items = [closure_12(state(1189).ThemedIcon, obj2), state(7013).smartOutput(node, output, state)];
  obj.children = items;
  const tmp2Result = closure_13(state(5923).Text, obj, state.key);
  let tmp5Result = tmp2Result;
  if (!state.disablePressableChannelMention) {
    const obj3 = { accessibilityRole: str, style: null, pointerEvents: null, onPress: null, children: null };
    let channelMention = styles.channel;
    if (channelMention == null) {
      channelMention = tmp.channelMention;
    }
    const items1 = [channelMention];
    let tmp10 = null;
    if (null != state.mentionPillOffsetY) {
      const obj4 = { transform: null };
      const obj5 = { translateY: state.mentionPillOffsetY };
      const items2 = [obj5];
      obj4.transform = items2;
      tmp10 = obj4;
    }
    items1[1] = tmp10;
    obj3.style = items1;
    let str3 = "auto";
    if (state.noStyleAndInteraction) {
      str3 = "none";
    }
    obj3.pointerEvents = str3;
    obj3.onPress = function onPress(stopPropagation) {
      if (!state.noStyleAndInteraction) {
        stopPropagation.stopPropagation();
        LinkingDefault.openURL(node.attachmentLink);
      }
    };
    obj3.children = tmp2Result;
    tmp5Result = closure_12(closure_5, obj3, state.key);
  }
  return tmp5Result;
}
function MarkupCommandMention(state) {
  state = state.state;
  ({ node, output, styles } = state);
  const obj = { node, output, state, style: null };
  let mention = styles.mention;
  const tmp = closure_16();
  if (mention == null) {
    mention = tmp.mention;
  }
  obj.style = mention;
  return application_id(MarkupReactCommandRuleDefault, obj, state.key);
}
get_ActivityIndicator = fn(17);
({
  PixelRatio: closure_4,
  Pressable: hasOwnProperty,
  View: closure_6,
  Text: metroImportDefault,
} = get_ActivityIndicator);
const EMOJI_CHAT_SIZE = fn(1071).EMOJI_CHAT_SIZE;
const StaticChannelId = fn(5254).StaticChannelId;
const Fonts = fn(1082).Fonts;
const jsxProd = fn(21);
({ jsx: closure_12, jsxs: map1 } = jsxProd);
let style = {
  unicodeEmoji: null,
  emoji: null,
  guildIcon: null,
  staticRouteLinkIcon: null,
  list: null,
  listItem: null,
  bullet: null,
  strong: null,
  spoilerHiddenText: null,
};
let obj2 = { transform: null };
let items = [{ translateY: nativeDefault.space.PX_4 }];
obj2.transform = items;
style.unicodeEmoji = obj2;
style.emoji = { width: EMOJI_CHAT_SIZE, height: EMOJI_CHAT_SIZE, resizeMode: "contain" };
style.guildIcon = { paddingEnd: 2, paddingBottom: 1 };
style.staticRouteLinkIcon = { paddingEnd: 2, top: 1 };
style.list = { paddingTop: 16 };
style.listItem = { paddingTop: 4 };
style.bullet = { fontFamily: Fonts.CODE_BOLD };
style.strong = { fontFamily: Fonts.PRIMARY_BOLD };
let obj3 = { translateY: nativeDefault.space.PX_4 };
style.spoilerHiddenText = { color: fn(5959).SPOILER_HIDDEN_TEXT_COLOR, backgroundColor: "isArray" };
const createStyles = fn(5396);
let obj6 = {
  link: null,
  channelMention: null,
  channelMentionText: null,
  mention: null,
  inlineCode: null,
  codeBlock: null,
  blockQuote: null,
};
let obj4 = { color: fn(5959).SPOILER_HIDDEN_TEXT_COLOR, backgroundColor: "isArray" };
obj6.link = { fontFamily: Fonts.PRIMARY_BOLD, color: nativeDefault.colors.TEXT_LINK };
let obj7 = { fontFamily: Fonts.PRIMARY_BOLD, color: nativeDefault.colors.TEXT_LINK };
obj6.channelMention = {
  backgroundColor: nativeDefault.colors.MENTION_BACKGROUND,
  borderRadius: 3,
  paddingHorizontal: 2,
  alignItems: "center",
};
let obj8 = {
  backgroundColor: nativeDefault.colors.MENTION_BACKGROUND,
  borderRadius: 3,
  paddingHorizontal: 2,
  alignItems: "center",
};
obj6.channelMentionText = { color: nativeDefault.colors.MENTION_FOREGROUND };
let obj9 = { color: nativeDefault.colors.MENTION_FOREGROUND };
obj6.mention = {
  color: nativeDefault.colors.MENTION_FOREGROUND,
  backgroundColor: nativeDefault.colors.MENTION_BACKGROUND,
};
let obj10 = {
  color: nativeDefault.colors.MENTION_FOREGROUND,
  backgroundColor: nativeDefault.colors.MENTION_BACKGROUND,
};
obj6.inlineCode = {
  fontFamily: Fonts.CODE_BOLD,
  color: nativeDefault.colors.TEXT_DEFAULT,
  backgroundColor: nativeDefault.colors.BACKGROUND_CODE,
};
let obj11 = {
  fontFamily: Fonts.CODE_BOLD,
  color: nativeDefault.colors.TEXT_DEFAULT,
  backgroundColor: nativeDefault.colors.BACKGROUND_CODE,
};
obj6.codeBlock = {
  fontFamily: Fonts.CODE_BOLD,
  color: nativeDefault.colors.TEXT_DEFAULT,
  backgroundColor: nativeDefault.colors.BACKGROUND_CODE,
};
const obj12 = {
  fontFamily: Fonts.CODE_BOLD,
  color: nativeDefault.colors.TEXT_DEFAULT,
  backgroundColor: nativeDefault.colors.BACKGROUND_CODE,
};
obj6.blockQuote = { borderLeftWidth: 4, borderLeftColor: nativeDefault.colors.SPINE_DEFAULT, paddingLeft: 8 };
let closure_16 = createStyles.createStyles(obj6);
let c17 = "  ";
const MarkupInlineChannelMentionRules = fn(11412);
let closure_28 = MarkupInlineChannelMentionRules.createInlineChannelReact();
let size = fn(2);
let result = size.fileFinishedImporting("modules/markup/MarkupReactRules.native.tsx");

export default function createRules() {
  if (styles === undefined) {
    styles = {};
  }
  if (arg1 === undefined) {
    let obj2 = {};
  }
  closure_129_0 = undefined;
  let obj3 = styles;
  if (styles === undefined) {
    obj3 = {};
  }
  closure_129_0 = obj3;
  closure_130_0 = undefined;
  closure_130_1 = undefined;
  if (styles === undefined) {
    styles = {};
  }
  let str = arg2;
  closure_130_0 = styles;
  if (arg2 === undefined) {
    str = "username";
  }
  const react = (node, output, insideSpoiler) => {
    if (insideSpoiler.insideSpoiler) {
      let smartOutputResult = MarkupRulesUtils.smartOutput(node, output, insideSpoiler);
    } else if (insideSpoiler.noStyleAndInteraction) {
      let textColor;
      if (insideSpoiler != null) {
        textColor = insideSpoiler.textColor;
      }
      obj2 = { color: textColor, children: MarkupRulesUtils.smartOutput(node, output, insideSpoiler) };
      smartOutputResult = application_id(MarkupText, obj2, insideSpoiler.key);
    } else {
      styles = { state: insideSpoiler, node, output, styles: null };
      styles.styles = styles;
      smartOutputResult = application_id(MarkupLink, styles, insideSpoiler.key);
    }
    return smartOutputResult;
  };
  closure_130_1 = str;
  return {
    [closure_0(closure_2[50]).AST_KEY.TEXT]: {
      react(content, output, textColor) {
        if (typeof content.content === "string") {
          content = content.content;
        } else {
          textColor = undefined;
          if (textColor != null) {
            textColor = textColor.textColor;
          }
          const obj = { color: textColor, children: null };
          obj.children = obj(7013).smartOutput(content, output, textColor);
          content = closure_1_12(MarkupText, obj, textColor.key);
          obj2 = obj(7013);
        }
        return content;
      },
    },
    [closure_0(closure_2[50]).AST_KEY.STRIKETHROUGH]: {
      react(node, output, textColor) {
        const obj = { style: { textDecorationLine: "line-through" }, color: null, variant: null, children: null };
        textColor = undefined;
        if (textColor != null) {
          textColor = textColor.textColor;
        }
        obj.color = textColor;
        obj.variant = textColor.textVariant;
        obj.children = obj(7013).smartOutput(node, output, textColor);
        return closure_1_12(MarkupText, obj, textColor.key);
      },
    },
    [closure_0(closure_2[50]).AST_KEY.UNDERLINE]: {
      react(node, output, textColor) {
        const obj = { style: { textDecorationLine: "underline" }, color: null, variant: null, children: null };
        textColor = undefined;
        if (textColor != null) {
          textColor = textColor.textColor;
        }
        obj.color = textColor;
        obj.variant = textColor.textVariant;
        obj.children = obj(7013).smartOutput(node, output, textColor);
        return closure_1_12(MarkupText, obj, textColor.key);
      },
    },
    [closure_0(closure_2[50]).AST_KEY.ITALICS]: {
      react(node, output, textColor) {
        const em = obj.em;
        let str;
        if (em != null) {
          str = em.fontStyle;
        }
        if (str == null) {
          str = "italic";
        }
        obj = { style: { fontStyle: str }, color: null, variant: null, children: null };
        textColor = undefined;
        if (textColor != null) {
          textColor = textColor.textColor;
        }
        obj.color = textColor;
        obj.variant = textColor.textVariant;
        obj.children = MarkupRulesUtils.smartOutput(node, output, textColor);
        return application_id(MarkupText, obj, textColor.key);
      },
    },
    [closure_0(closure_2[50]).AST_KEY.STRONG]: {
      react(node, output, textColor) {
        let strong = obj.strong;
        if (strong == null) {
          strong = obj.strong;
        }
        obj = { style: strong, color: null, variant: null, children: null };
        textColor = undefined;
        if (textColor != null) {
          textColor = textColor.textColor;
        }
        obj.color = textColor;
        obj.variant = textColor.textVariant;
        obj.children = MarkupRulesUtils.smartOutput(node, output, textColor);
        return application_id(MarkupText, obj, textColor.key);
      },
    },
    [closure_0(closure_2[50]).AST_KEY.LINK]: { react },
    [closure_0(closure_2[50]).AST_KEY.URL]: { react },
    [closure_0(closure_2[50]).AST_KEY.AUTOLINK]: { react },
    [closure_0(closure_2[50]).AST_KEY.LINE_BREAK]: {
      react(arg0, arg1, textColor) {
        let color;
        if (textColor != null) {
          color = textColor.textColor;
        }
        return closure_1_12(MarkupText, { color, children: "\n" }, textColor.key);
      },
    },
    [closure_0(closure_2[50]).AST_KEY.HIGHLIGHT]: {
      react(node, output, textColor) {
        textColor = undefined;
        if (textColor != null) {
          textColor = textColor.textColor;
        }
        obj = { color: textColor, children: obj(7013).smartOutput(node, output, textColor) };
        return closure_1_12(MarkupText, obj, textColor.key);
      },
    },
    [closure_0(closure_2[50]).AST_KEY.BLOCK_QUOTE]: {
      react(node, output, state) {
        styles = { styles, state, node, output };
        return application_id(MarkupBlockQuote, styles, state.key);
      },
    },
    [closure_0(closure_2[50]).AST_KEY.PARAGRAPH]: {
      order: 600,
      react(node, output, textColor) {
        textColor = undefined;
        if (textColor != null) {
          textColor = textColor.textColor;
        }
        obj = { color: textColor, children: obj(7013).smartOutput(node, output, textColor) };
        return closure_1_12(MarkupText, obj, textColor.key);
      },
    },
    [closure_0(closure_2[50]).AST_KEY.EMOJI]: {
      react(surrogate, arg1, enableEmojiInteraction) {
        const children = surrogate.surrogate || surrogate.content;
        if (enableEmojiInteraction.enableEmojiInteraction) {
          if (!enableEmojiInteraction.noStyleAndInteraction) {
            if (!enableEmojiInteraction.inLink) {
              let str = enableEmojiInteraction.textVariant;
              if (str == null) {
                str = "text-sm/medium";
              }
              const obj = {
                variant: str,
                color: "none",
                accessibilityRole: "button",
                accessibilityLabel: surrogate.content,
                onPress(stopPropagation) {
                  stopPropagation.stopPropagation();
                  obj2(11592)({ surrogate: children, content: surrogate.content });
                },
                children,
              };
              const tmp2Result = closure_12(surrogate(5923).Text, obj, enableEmojiInteraction.key);
              let tmp2Result2 = tmp2Result;
              if (tmp3Result.isAndroid()) {
                obj2 = { style: closure_14.unicodeEmoji, children: tmp2Result };
                tmp2Result2 = closure_12(closure_6, obj2, enableEmojiInteraction.key);
              }
              return tmp2Result2;
            }
          }
        }
        return closure_12(closure_7, { children }, enableEmojiInteraction.key);
      },
    },
    [closure_0(closure_2[50]).AST_KEY.CUSTOM_EMOJI]: {
      react(node, arg1, state) {
        styles = { state, node, styles };
        return application_id(MarkupCustomEmoji, styles, state.key);
      },
    },
    [closure_0(closure_2[50]).AST_KEY.SPOILER]: {
      react(id, output, key) {
        obj = {
          id: id.id,
          spoilerStyle: obj.spoiler,
          spoilerRevealedStyle: obj.spoilerRevealed,
          hiddenContent: null,
          children: null,
        };
        const tmp = SpoilerDefault;
        const obj3 = {};
        const merged = Object.assign(key);
        obj3.insideSpoiler = true;
        obj.hiddenContent = MarkupRulesUtils.smartOutput(id, output, obj3);
        obj.children = MarkupRulesUtils.smartOutput(id, output, key);
        return application_id(tmp, obj, key.key);
      },
    },
    [closure_0(closure_2[50]).AST_KEY.STATIC_ROUTE_LINK]: {
      react(channelId, output, insideSpoiler) {
        let tmp = require;
        let smartOutput = dependencyMap;
        styles = MarkupRulesUtils;
        if (!styles.isStaticRouteIconType(channelId.channelId)) {
          return null;
        } else if (insideSpoiler.insideSpoiler) {
          tmp = MarkupRulesUtils;
          smartOutput = tmp.smartOutput;
          let smartOutputResult = smartOutput(channelId, output, insideSpoiler);
        } else {
          obj2 = { styles, variants: null, state: null, node: null, output: null };
          obj2.variants = obj2;
          obj2.state = insideSpoiler;
          obj2.node = channelId;
          obj2.output = output;
          smartOutputResult = application_id(MarkupStaticRouteLink, obj2, insideSpoiler.key);
        }
      },
    },
    [closure_0(closure_2[50]).AST_KEY.INLINE_CODE]: {
      react(node, output, state) {
        styles = { styles, state, node, output };
        return application_id(MarkupInlineCode, styles, state.key);
      },
    },
    [closure_0(closure_2[50]).AST_KEY.CODE_BLOCK]: {
      parse(arg0, arg1, arg2) {
        obj = obj2(6892).RULES[obj(undefined, 5957).AST_KEY.CODE_BLOCK];
        const parsed = obj.parse(arg0, arg1, arg2);
        if ("ansi" === str.toLowerCase()) {
          const content = parsed.content;
          parsed.content = content.replaceAll(obj(7013).ANSI_CONTROL_SEQUENCE_RE_GLOBAL, "");
        }
        return parsed;
      },
      react(node, output, state) {
        styles = { styles, state, node, output };
        return application_id(MarkupCodeBlock, styles, state.key);
      },
    },
    [closure_0(closure_2[50]).AST_KEY.MENTION]: {
      react: (content, output, insideSpoiler) => {
        if (insideSpoiler.insideSpoiler) {
          if (typeof content.content === "string") {
            content = content.content;
          } else {
            obj2 = MarkupRulesUtils;
            content = obj2.smartOutput(content, output, insideSpoiler);
          }
        } else {
          styles = { roleStyle: obj2, state: insideSpoiler, node: content, output, styles: null };
          styles.styles = styles;
          return application_id(MarkupMention, styles, insideSpoiler.key);
        }
      },
    },
    [closure_0(closure_2[50]).AST_KEY.CHANNEL_MENTION]: {
      react(node, output, insideSpoiler) {
        if (insideSpoiler.insideSpoiler) {
          obj2 = MarkupInlineChannelMentionRules2;
          let result = obj2.inlineChannelMentionReact(node, output, insideSpoiler);
        } else {
          styles = { styles: null, state: null, node: null, output: null, variants: null };
          styles.styles = styles;
          styles.state = insideSpoiler;
          styles.node = node;
          styles.output = output;
          styles.variants = obj2;
          result = application_id(MarkupChannelMention, styles, insideSpoiler.key);
        }
        return result;
      },
    },
    [closure_0(closure_2[50]).AST_KEY.ATTACHMENT_LINK]: {
      react(node, output, insideSpoiler) {
        if (insideSpoiler.insideSpoiler) {
          obj2 = MarkupRulesUtils;
          let smartOutputResult = obj2.smartOutput(node, output, insideSpoiler);
        } else {
          styles = { styles: null, state: null, node: null, output: null, variants: null };
          styles.styles = styles;
          styles.state = insideSpoiler;
          styles.node = node;
          styles.output = output;
          styles.variants = obj2;
          smartOutputResult = application_id(MarkupAttachmentLink, styles, insideSpoiler.key);
        }
        return smartOutputResult;
      },
    },
    [closure_0(closure_2[50]).AST_KEY.SOUNDBOARD]: {
      react(node, output, key) {
        const obj = { variant: "body-md/semibold", children: null };
        items = ["<sound:", obj(7013).smartOutput(node, output, key), ">"];
        obj.children = items;
        return closure_1_13(obj(5923).Text, obj, key.key);
      },
    },
    [closure_0(closure_2[50]).AST_KEY.GUILD]: {
      react(icon, output, insideSpoiler) {
        if (insideSpoiler.insideSpoiler) {
          return tmp(dependencyMap[29]).smartOutput(icon, output, insideSpoiler);
        } else {
          let num = 2;
          if (!tmpResult3.isAndroid()) {
            let num3 = 0;
            if (closure_1_4.getFontScale() < 1.5) {
              num3 = 1;
            }
            num = num3;
          }
          if (null == icon.icon) {
            let textColor;
            if (insideSpoiler != null) {
              textColor = insideSpoiler.textColor;
            }
            const obj = { color: textColor, children: null };
            obj2 = { style: style.guildIcon, children: null };
            items = [closure_1_12(closure_1_6, obj2)];
            let textColor1;
            if (insideSpoiler != null) {
              textColor1 = insideSpoiler.textColor;
            }
            const obj3 = {
              color: textColor1,
              children: tmp(dependencyMap[29]).smartOutput(icon, output, insideSpoiler),
            };
            items[1] = closure_1_12(MarkupText, obj3);
            obj.children = items;
            return closure_1_13(MarkupText, obj, insideSpoiler.key);
          } else {
            const obj4 = { style: null, icon: null, size: null };
            const obj5 = { top: num };
            obj4.style = obj5;
            obj4.icon = icon.icon;
            const fontScale = closure_1_4.getFontScale();
            if (fontScale < 1) {
              let XXSMALL = tmp(dependencyMap[22]).GuildIconSizes.XXXSMALL;
            } else if (fontScale < 1.25) {
              XXSMALL = tmp(dependencyMap[22]).GuildIconSizes.XXSMALL_12;
            } else {
              XXSMALL = tmp(dependencyMap[22]).GuildIconSizes.XXSMALL;
            }
            obj4.size = XXSMALL;
            closure_1_12(obj2(dependencyMap[22]), obj4);
            const tmp8 = obj2(dependencyMap[22]);
          }
          tmpResult3 = tmp(dependencyMap[51]);
        }
      },
    },
    [closure_0(closure_2[50]).AST_KEY.CHANNEL]: {
      react(iconType, output, insideSpoiler) {
        if (insideSpoiler.insideSpoiler) {
          return closure_1_28(iconType, output, insideSpoiler);
        } else {
          let str = iconType.iconType;
          if (str == null) {
            str = "text";
          }
          let num = 2;
          if ("text" === str) {
            num = 0;
          }
          const obj = { themedColor: obj2(575).colors.MENTION_FOREGROUND, source: null, size: null, style: null };
          obj2 = obj(6918);
          obj.source = obj2.getChannelMentionIcon(str);
          const fontScale = closure_1_4.getFontScale();
          if (fontScale < 1) {
            let SMALL = tmp3(1189).Icon.Sizes.EXTRA_SMALL_10;
          } else if (fontScale < 1.25) {
            SMALL = tmp3(1189).Icon.Sizes.EXTRA_SMALL;
          } else {
            SMALL = tmp3(1189).Icon.Sizes.SMALL;
          }
          obj.size = SMALL;
          obj.style = { top: 1 };
          let textColor;
          if (insideSpoiler != null) {
            textColor = insideSpoiler.textColor;
          }
          const obj3 = { color: textColor, children: null };
          const obj4 = { style: null, children: null };
          const obj5 = { paddingEnd: num };
          obj4.style = obj5;
          obj4.children = closure_1_12(obj(1189).ThemedIcon, obj);
          items = [closure_1_12(closure_1_6, obj4)];
          const tmp2Result = closure_1_12(obj(1189).ThemedIcon, obj);
          items[1] = obj(7013).smartOutput(iconType, output, insideSpoiler);
          obj3.children = items;
          return closure_1_13(MarkupText, obj3, insideSpoiler.key);
        }
      },
    },
    [closure_0(closure_2[50]).AST_KEY.COMMAND_MENTION]: {
      react(node, output, insideSpoiler) {
        if (insideSpoiler.insideSpoiler) {
          let smartOutputResult = MarkupRulesUtils.smartOutput(node, output, insideSpoiler);
        } else {
          styles = { styles: null, state: null, node: null, output: null };
          styles.styles = styles;
          styles.state = insideSpoiler;
          styles.node = node;
          styles.output = output;
          smartOutputResult = application_id(MarkupCommandMention, styles, insideSpoiler.key);
        }
        return smartOutputResult;
      },
    },
    [closure_0(closure_2[50]).AST_KEY.GAME_MENTION]: {
      react(gameId, arg1, insideSpoiler) {
        if (insideSpoiler.insideSpoiler) {
          const _HermesInternal = HermesInternal;
          let combined = "<@$" + gameId.gameId + ">";
        } else {
          const obj = { node: gameId, state: insideSpoiler };
          combined = closure_1_12(obj2(11409), obj, insideSpoiler.key);
        }
        return combined;
      },
    },
    [closure_0(closure_2[50]).AST_KEY.TIMESTAMP]: {
      react(node, arg1, textVariant) {
        obj = {
          node,
          style: obj.timestamp,
          variant: textVariant.textVariant,
          interactive: !textVariant.noStyleAndInteraction,
        };
        return application_id(TimestampDefault, obj, textVariant.key);
      },
    },
    [closure_0(closure_2[50]).AST_KEY.LIST]: {
      react(start, arg1, level) {
        closure_1 = arg1;
        dependencyMap = level;
        const start2 = start;
        closure_5 = null != start.start ? start.start : level.start;
        if (level.formatInline) {
          let textColor;
          if (level != null) {
            textColor = level.textColor;
          }
          obj2 = { color: textColor, children: null };
          items = start.items;
          obj2.children = items.map((item, index) => {
            let str = "\u2022 ";
            if (true === start.ordered) {
              str = "\u2022 ";
              if (null != closure_5) {
                const _HermesInternal = HermesInternal;
                str = "" + closure_5 + index + ". ";
              }
            }
            const children = [str, ,];
            const obj = {};
            const merged = Object.assign(level);
            obj.key = "" + level.key + "-" + index;
            children[1] = closure_1(item, obj);
            let str4 = " ";
            if (index !== start.items.length - 1) {
              str4 = closure_2_17;
            }
            children[2] = str4;
            return closure_2_13(React.Fragment, { children }, "list-" + level.key + "-item-" + index);
          });
          let _HermesInternal2 = HermesInternal;
          return closure_12(closure_15, obj2, "list-" + level.key);
        } else {
          let items1 = start.items;
          let mapped = items1.map((arr, index) => {
            start = arr;
            if (0 !== num) {
              obj2 = {};
              const merged = Object.assign(level);
              const _HermesInternal2 = HermesInternal;
              let str5 = "";
              obj2.key = "" + level.key + "-" + index;
              obj2.level = tmp + 1;
              let sum = closure_5;
              if (null != closure_5) {
                sum = closure_5 + 1;
              }
              obj2.start = sum;
              const obj3 = { style: closure_1_14.listItem, variant: "body-sm/medium", children: null };
              const obj4 = { style: closure_1_14.bullet, color: null, children: null };
              let textColor;
              if (level != null) {
                textColor = level.textColor;
              }
              obj4.color = textColor;
              let repeatResult = str5;
              if (tmp > 0) {
                repeatResult = closure_1_17.repeat(tmp);
              }
              items = [repeatResult, "\u26AC "];
              obj4.children = items;
              const _HermesInternal3 = HermesInternal;
              const items1 = [closure_1_13(closure_1_15, obj4, "list-" + level.key + "-item-" + index + "-bullet"), ,];
              const _Array = Array;
              if (Array.isArray(arr)) {
                let mapped = arr.map((type, index) => {
                  let str = tmp;
                  const sum = index + 1;
                  if ("list" === type.type) {
                    str = "\n";
                  }
                  let str2 = sum === closure_0.length;
                  const children = [str, obj2(type, obj2)];
                  if (str2) {
                    str2 = !tmp;
                  }
                  if (str2) {
                    str2 = "\n";
                  }
                  children[2] = str2;
                  return closure_3_13(React.Fragment, { children }, index);
                });
              } else {
                mapped = obj2(arr, obj2);
              }
              items1[1] = mapped;
              if (start2.items.length !== index + 1) {
                str5 = closure_1_17;
              }
              items1[2] = str5;
              obj3.children = items1;
              const _HermesInternal4 = HermesInternal;
              return closure_1_13(start(level[11]).Text, obj3, "list-" + level.key + "-item-" + index);
            } else {
              let str = start2.ordered;
              if (typeof str === "boolean") {
                if (start2.ordered) {
                  str = closure_5;
                }
                const _HermesInternal = HermesInternal;
                const sum1 = str + index;
                str = "";
                let str2 = "" + sum1 + ". ";
              }
              str2 = "\u25CF ";
              if (obj.isAndroid()) {
                str2 = "\u2022 ";
              }
              obj = start(level[51]);
            }
          });
          let obj = { style: closure_14.list, variant: "body-sm/medium", children: mapped };
          let _HermesInternal = HermesInternal;
          return closure_12(start(5923).Text, obj, "list-" + level.key);
        }
      },
    },
    [closure_0(closure_2[50]).AST_KEY.HEADING]: {
      react(level, output, formatInline) {
        if (formatInline.formatInline) {
          let textColor;
          if (formatInline != null) {
            textColor = formatInline.textColor;
          }
          obj2 = { variant: "body-sm/semibold", color: textColor, children: null };
          const obj3 = {};
          const merged = Object.assign(formatInline);
          obj3.textVariant = "body-sm/semibold";
          items = [obj(7013).smartOutput(level, output, obj3), " "];
          obj2.children = items;
          return closure_1_13(MarkupText, obj2, formatInline.key);
        } else {
          let str = "heading-xl/semibold";
          if (1 !== level.level) {
            let str2 = "heading-sm/semibold";
            if (2 === level.level) {
              str2 = "heading-lg/semibold";
            }
            str = str2;
          }
          obj = { variant: str, color: null, children: null };
          let str3 = "text-strong";
          if (formatInline.forceWhite) {
            str3 = "text-overlay-light";
          }
          obj.color = str3;
          const obj4 = {};
          const merged1 = Object.assign(formatInline);
          obj4.textVariant = str;
          const items1 = [obj(7013).smartOutput(level, output, obj4), "\n"];
          obj.children = items1;
          return closure_1_13(obj(5923).Text, obj, formatInline.key);
        }
      },
    },
    [closure_0(closure_2[50]).AST_KEY.SUBTEXT]: {
      react(node, output, key) {
        const obj = { variant: "body-sm/normal", color: "text-muted", children: null };
        items = [obj(7013).smartOutput(node, output, key), "\n"];
        obj.children = items;
        return closure_1_13(obj(5923).Text, obj, key.key);
      },
    },
    [closure_0(closure_2[50]).AST_KEY.SILENT_PREFIX]: {
      react(content, output, textColor) {
        if (typeof content.content === "string") {
          content = content.content;
        } else {
          textColor = undefined;
          if (textColor != null) {
            textColor = textColor.textColor;
          }
          const obj = { color: textColor, children: null };
          obj.children = obj(7013).smartOutput(content, output, textColor);
          content = closure_1_12(MarkupText, obj, textColor.key);
          obj2 = obj(7013);
        }
        return content;
      },
    },
  };
}
export { MarkupText };
export function plainMentionRenderer(content, output, state) {
  if (typeof content.content === "string") {
    content = content.content;
  } else {
    content = MarkupRulesUtils.smartOutput(content, output, state);
  }
  return content;
}
export function plainSpoilerRenderer(content) {
  let str = "\u2588\u2588\u2588";
  if (typeof content.content === "string") {
    str = content.content.replace(/[^\n]/g, "\u2588");
  }
  return str;
}
export const createFetchingGameMentionRule = fn(11409).createFetchingGameMentionRule;
