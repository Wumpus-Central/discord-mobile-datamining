// discord_app/modules/messages/native/long_press/LongPressMessageActionSheet.tsx
import FlagUtils from "../../../../../discord_common/js/shared/utils/FlagUtils.tsx";
import MetaQuestUtils from "../../../device/MetaQuestUtils.android.tsx";
import AppAnalyticsUtilsDefault from "../../../app_analytics/AppAnalyticsUtils.tsx";
import useAnalyticsLocations from "../../../app_analytics/useAnalyticsLocations.tsx";
import ActionSheet from "../../../../design/components/Sheet/native/ActionSheet.native.tsx";
import showLongPressMessageActionSheet from "showLongPressMessageActionSheet.tsx";
import EmojiRowUtils from "../../../action_sheet/native/components/EmojiRowUtils.tsx";
import EmojiRowDefault from "../../../action_sheet/native/components/EmojiRow.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import GuildAutomodMessageStore from "../../../guild_automod/GuildAutomodMessageStore.tsx";
import ReportToModStore from "../../../report_to_mod/ReportToModStore.tsx";
import SavedMessagesStore from "../../../saved_messages/SavedMessagesStore.tsx";
import AuthenticationStore from "../../../../stores/AuthenticationStore.tsx";
import GuildStore from "../../../../stores/GuildStore.tsx";
import PermissionStore from "../../../../stores/PermissionStore.tsx";

const require = globalThis.__r;

require = fn;
let isMessageComponentsV2 = fn(5341).isMessageComponentsV2;
const FileUploadErrorTypes = fn(5403).FileUploadErrorTypes;
const Constants = fn(1071);
({
  AnalyticEvents: closure_14,
  AnalyticsPages: closure_15,
  ChannelTypes: closure_16,
  GuildFeatures: closure_17,
  LOCAL_BOT_ID: closure_18,
  MessageAttachmentFlags: closure_19,
  MessageFlags: closure_20,
  MessageStates: closure_21,
  MessageTypes: closure_22,
  MessageTypesSets: closure_23,
  Permissions: closure_24,
} = Constants);
const jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/messages/native/long_press/LongPressMessageActionSheet.tsx");

export default function LongPressMessageActionSheet(analyticsLocation) {
  _require = analyticsLocation;
  const tmp3 = analyticsLocation;
  analyticsLocations = analyticsLocations(analyticsLocation[13])(
    analyticsLocations(analyticsLocation[14]).MESSAGE_LONG_PRESS_MENU,
  ).analyticsLocations;
  analyticsLocation = analyticsLocation.analyticsLocation;
  if (undefined === analyticsLocation) {
    analyticsLocation = {};
  }
  ({ user, message } = analyticsLocation);
  let channel = analyticsLocation.channel;
  ({ chatInputRef: noop, selectedMedia } = analyticsLocation);
  let actionSheetSource = analyticsLocation.actionSheetSource;
  let tmp5;
  if (undefined !== actionSheetSource) {
    tmp5 = actionSheetSource;
  }
  actionSheetSource = tmp5;
  const canAddNewReactions = analyticsLocation.canAddNewReactions;
  closure_8 = undefined !== canAddNewReactions && canAddNewReactions;
  items = [analyticsLocation, channel];
  const effect = noop.useEffect(() => {
    const obj2 = { channel_id: channel.id, guild_id: channel.guild_id, location: null };
    const obj = AppAnalyticsUtilsDefault;
    const merged = Object.assign(analyticsLocation);
    obj2.location = { page: channel.isPrivate() ? constants.DM_CHANNEL : constants.GUILD_CHANNEL };
    obj.trackWithMetadata(constants.MESSAGE_ACTION_SHEET_OPENED, obj2);
    const obj3 = { page: channel.isPrivate() ? constants.DM_CHANNEL : constants.GUILD_CHANNEL };
  }, items);
  const items1 = [analyticsLocation];
  isMessageComponentsV2 = noop.useCallback(() => {
    const result = showLongPressMessageActionSheet.showLongPressMessageActionSheet(closure_0);
  }, items1);
  const tmp8 = _require;
  const tmp4 = analyticsLocations(analyticsLocation[13]);
  const canReplyToMessage = require("canReplyToMessage").useCanReplyToMessage(channel, message);
  let obj3 = require("canReplyToMessage");
  const canForwardMessage = require("canForwardMessage").useCanForwardMessage(message);
  const guild = GuildStore.getGuild(channel.guild_id);
  let obj4 = require("canForwardMessage");
  const items2 = [closure_8];
  let obj5 = require("initialize");
  [tmp13, tmp14] = channel(
    require("initialize").useStateFromStoresArray(items2, () => {
      items = [
        SavedMessagesStore.isMessageReminder(channel.id, message.id),
        SavedMessagesStore.isMessageBookmarked(channel.id, message.id),
      ];
      return items;
    }),
    2,
  );
  const tmp12 = channel(
    require("initialize").useStateFromStoresArray(items2, () => {
      items = [
        SavedMessagesStore.isMessageReminder(channel.id, message.id),
        SavedMessagesStore.isMessageBookmarked(channel.id, message.id),
      ];
      return items;
    }),
    2,
  );
  const isNonModInLockedThread = require("ThreadHooks").useIsNonModInLockedThread(channel);
  let id;
  const obj6 = require("ThreadHooks");
  if (channel != null) {
    id = channel.id;
  }
  const tmpResult = analyticsLocations(tmp3[21]);
  const tmp19 = null != selectedMedia.getMessage(message.id);
  const tmp20 = analyticsLocations(tmp3[22])(message);
  const tmpResultResult = analyticsLocations(tmp3[21])(id);
  AuthenticationStore = tmp8(tmp3[20]).useIsActiveChannelOrUnarchivableThread(channel);
  if (user != null) {
    const isNonUserBotResult = user.isNonUserBot();
  }
  const id1 = AuthenticationStore.getId();
  const DeveloperMode = tmp8(tmp3[23]).DeveloperMode;
  const setting = DeveloperMode.getSetting();
  const canResult = PermissionStore.can(props16.MANAGE_MESSAGES, channel);
  const tmp8Result = tmp8(tmp3[20]);
  const canResult1 = PermissionStore.can(props16.SEND_MESSAGES, channel);
  const canToggleGuildOfficialMessages = tmp8(tmp3[24]).useCanToggleGuildOfficialMessages(
    message,
    channel,
    "LongPressMessageActionSheet",
  );
  let hasFlagResult = message.hasFlag(props12.CROSSPOSTED);
  let tmp31 = !hasFlagResult;
  const tmp8Result16 = tmp8(tmp3[24]);
  if (!hasFlagResult) {
    tmp31 = channel.type === props3.GUILD_ANNOUNCEMENT;
  }
  if (tmp31) {
    let hasItem;
    if (guild != null) {
      const features = guild.features;
      hasItem = features.has(props4.NEWS);
    }
    tmp31 = hasItem;
  }
  if (tmp31) {
    tmp31 = canResult1;
  }
  if (tmp31) {
    tmp31 = message.author.id === id1 || canResult;
    const tmp35 = message.author.id === id1 || canResult;
  }
  if (tmp31) {
    tmp31 = message.type === props14.DEFAULT;
  }
  if (tmp31) {
    tmp31 = !message.isPoll();
  }
  const tmp30 = analyticsLocations(tmp3[25])(message, channel);
  const canStartPublicThread = tmp8(tmp3[20]).computeCanStartPublicThread(channel, message);
  const contentMessage = message.getContentMessage();
  if (isMessageComponentsV2(contentMessage)) {
    let allTextDisplayContent = tmp8(tmp3[26]).getAllTextDisplayContent(contentMessage.components);
    const tmp8Result18 = tmp8(tmp3[26]);
  } else {
    allTextDisplayContent = contentMessage.content;
  }
  let canDeleteOwnMessageResult = canResult;
  if (!canResult) {
    canDeleteOwnMessageResult = message.canDeleteOwnMessage(id1);
  }
  if (canDeleteOwnMessageResult) {
    canDeleteOwnMessageResult = length > 0;
  }
  if (canDeleteOwnMessageResult) {
    canDeleteOwnMessageResult = message.author.id !== props8;
  }
  if (canDeleteOwnMessageResult) {
    canDeleteOwnMessageResult = !tmp8(tmp3[27]).hasFlag(message.flags, tmp28.EPHEMERAL);
    const tmp8Result19 = tmp8(tmp3[27]);
  }
  if (canDeleteOwnMessageResult) {
    canDeleteOwnMessageResult = tmp(tmp3[28])(message) >= 1;
  }
  let tmp46 = !tmp19;
  if (!tmp19) {
    tmp46 = message.interactionError !== props.EXPLICIT_CONTENT;
  }
  if (tmp46) {
    let result = null == message.interactionData;
    if (!result) {
      result = tmp8(tmp3[29]).canRetryInteractionData(message.interactionData);
      const tmp8Result20 = tmp8(tmp3[29]);
    }
    tmp46 = result;
  }
  const attachments1 = message.attachments;
  let tmp50 = message.author.id === id1;
  if (tmp50) {
    let tmp51 =
      attachments1.filter((flags) => {
        let tmp = null == flags.flags;
        if (!tmp) {
          tmp = !analyticsLocation(analyticsLocation[27]).hasFlag(flags.flags, props11.IS_THUMBNAIL);
          const obj = analyticsLocation(analyticsLocation[27]);
        }
        return tmp;
      }).length > 1;
    if (!tmp51) {
      tmp51 = "" !== message.content;
    }
    tmp50 = tmp51;
  }
  if (tmp50) {
    tmp50 = !tmp8(tmp3[30]).isSocialSdkComponentsMessage(message);
    const tmp8Result21 = tmp8(tmp3[30]);
  }
  const tmp8Result17 = tmp8(tmp3[20]);
  const items3 = [actionSheetSource];
  const stateFromStores = tmp8(tmp3[19]).useStateFromStores(items3, () =>
    ReportToModStore.hasReportedMessage(message.channel_id, message.id),
  );
  const tmp8Result22 = tmp8(tmp3[19]);
  let id2;
  if (guild != null) {
    id2 = guild.id;
  }
  function getProps(arrow) {
    const label = arrow.label;
    ({ onActionExecuted: analyticsLocations, disabled } = arrow);
    let obj = {
      arrow: arrow.arrow,
      icon: props17(analyticsLocation(analyticsLocation[33]).ActionSheetRow.Icon, { IconComponent }),
      label,
      onPress: null,
      variant: null,
      disabled: null,
    };
    ({ IconComponent, variant } = arrow);
    closure_3 = message(function* () {
      if (channel === 2) {
        channel = 3;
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
          channel = 2;
          if (0 === analyticsLocations) {
            if (arg0 === 1) {
              channel = 3;
              throw value;
            } else if (arg0 === 2) {
              channel = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_0 = tmp3;
              if (!ref.current) {
                const obj4 = {
                  actionSheetSource,
                  analyticsLocations,
                  announceAsyncCompletion,
                  channel,
                  chatInputRef,
                  label,
                  message,
                  onBack,
                  onActionExecuted,
                  selectedMedia,
                  disabled,
                };
                const result = label(disabled[34]).longPressMessageOptionHandler(obj4);
                if (null != result) {
                  ref.current = true;
                  message = 1;
                  analyticsLocations = 2;
                  channel = 1;
                  const obj5 = { value: result, done: false };
                  return obj5;
                }
              }
              channel = 3;
            }
          } else if (1 === tmp7) {
            message = 0;
            ref.current = false;
            throw closure_2;
          } else if (arg0 === 1) {
            channel = 3;
            throw value;
          } else if (arg0 !== 2) {
            message = 0;
            ref.current = false;
          }
          message = 0;
          ref.current = false;
          channel = 3;
          const obj = { value, done: true };
          return obj;
        } catch (tmp31) {
          closure_2 = tmp31;
          if (tmp4 === message) {
            channel = tmp2;
            throw tmp31;
          } else {
            analyticsLocations = tmp;
          }
        }
      }
    });
    obj.onPress = function onPress() {
      const self = this;
      const apply = closure_3.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    obj.variant = variant;
    obj.disabled = disabled;
    return obj;
  }
  function render(items5) {
    const obj = { value: analyticsLocations, children: null };
    const obj2 = { showGradient: true, startExpanded: MetaQuestUtils.isMetaQuest(), header: null, children: null };
    let shouldShowEmojiRowResult = EmojiRowUtils.shouldShowEmojiRow(closure_8, message, closure_10);
    if (shouldShowEmojiRowResult) {
      const obj5 = { message, channel };
      shouldShowEmojiRowResult = jsx(EmojiRowDefault, { message, channel });
    }
    obj2.header = shouldShowEmojiRowResult;
    let mapped;
    if (items5 != null) {
      mapped = items5.map((arr, index) =>
        props17(
          closure_1_0(closure_1_2[33]).ActionSheetRow.Group,
          {
            hasIcons: true,
            children: arr.map((item, index) => {
              ({ icon, arrow, label, onPress, variant, disabled } = item);
              return closure_1_25(
                closure_1_0(closure_1_2[33]).ActionSheetRow,
                { icon, arrow, label, onPress, variant, disabled },
                index,
              );
            }),
          },
          index,
        ),
      );
    }
    obj2.children = mapped;
    obj.children = jsx(ActionSheet.ActionSheet, {
      showGradient: true,
      startExpanded: MetaQuestUtils.isMetaQuest(),
      header: null,
      children: null,
    });
    return jsx(useAnalyticsLocations.AnalyticsLocationProvider, { value: analyticsLocations, children: null });
  }
  const isReportToModEnabled = tmp8(tmp3[31]).useIsReportToModEnabled(id2);
  GuildStore = tmp(tmp3[32])();
  PermissionStore = noop.useRef(false);
  if (message.state === props13.SEND_FAILED) {
    const items4 = [];
    if (tmp46) {
      let obj = { label: null, IconComponent: null };
      const intl17 = tmp8(tmp3[39]).intl;
      obj.label = intl17.string(tmp8(tmp3[39]).t["5911Lb"]);
      obj.IconComponent = tmp8(tmp3[40]).RetryIcon;
      items4.push(getProps(obj));
    }
    let tmp197 = null != allTextDisplayContent;
    if (tmp197) {
      tmp197 = allTextDisplayContent.length > 0;
    }
    if (tmp197) {
      const obj7 = { label: null, IconComponent: null };
      const intl18 = tmp8(tmp3[39]).intl;
      obj7.label = intl18.string(tmp8(tmp3[39]).t.JrGD7E);
      obj7.IconComponent = tmp8(tmp3[41]).CopyIcon;
      items4.push(getProps(obj7));
    }
    const obj9 = { label: null, IconComponent: null, variant: "danger" };
    const intl19 = tmp7(tmp2[39]).intl;
    obj9.label = intl19.string(tmp7(tmp2[39]).t.xwMqD7);
    obj9.IconComponent = tmp7(tmp2[42]).TrashIcon;
    items4.push(getProps(obj9));
    const items5 = [items4];
    return render(items5);
  } else if (message.state === tmp57.SENDING) {
    let tmp187 = null != allTextDisplayContent;
    if (tmp187) {
      tmp187 = allTextDisplayContent.length > 0;
    }
    const items6 = [];
    if (tmp187) {
      const obj10 = { label: null, IconComponent: null };
      const intl15 = tmp8(tmp3[39]).intl;
      obj10.label = intl15.string(tmp8(tmp3[39]).t.JrGD7E);
      obj10.IconComponent = tmp8(tmp3[41]).CopyIcon;
      items6.push(getProps(obj10));
    }
    const obj11 = { label: null, IconComponent: null, variant: "danger" };
    const intl16 = tmp8(tmp3[39]).intl;
    obj11.label = intl16.string(tmp8(tmp3[39]).t.xwMqD7);
    obj11.IconComponent = tmp8(tmp3[42]).TrashIcon;
    items6.push(getProps(obj11));
    const items7 = [items6];
    return render(items7);
  } else if (message.type === props14.THREAD_STARTER_MESSAGE) {
    const obj12 = { label: null, IconComponent: null };
    const intl14 = tmp8(tmp3[39]).intl;
    obj12.label = intl14.string(tmp8(tmp3[39]).t.k5WiPf);
    obj12.IconComponent = tmp8(tmp3[43]).LinkIcon;
    const items8 = [getProps(obj12)];
    const items9 = [items8];
    return render(items9);
  } else {
    const obj13 = { label: null, IconComponent: null };
    const intl20 = tmp8(tmp3[39]).intl;
    obj13.label = intl20.string(tmp8(tmp3[39]).t.fsBWmS);
    obj13.IconComponent = tmp8(tmp3[44]).PencilIcon;
    props = getProps(obj13);
    const obj14 = { label: null, IconComponent: null };
    const intl21 = tmp8(tmp3[39]).intl;
    obj14.label = intl21.string(tmp8(tmp3[39]).t.Y8ujqr);
    obj14.IconComponent = tmp8(tmp3[44]).PencilIcon;
    const props1 = getProps(obj14);
    const obj15 = { label: null, IconComponent: null };
    const intl22 = tmp8(tmp3[39]).intl;
    obj15.label = intl22.string(tmp8(tmp3[39]).t["5IEsGx"]);
    obj15.IconComponent = tmp8(tmp3[45]).ArrowAngleLeftUpIcon;
    const props2 = getProps(obj15);
    const obj16 = { label: null, IconComponent: null };
    const intl23 = tmp8(tmp3[39]).intl;
    obj16.label = intl23.string(tmp8(tmp3[39]).t.I3ltXO);
    obj16.IconComponent = tmp(tmp3[46]);
    props3 = getProps(obj16);
    const obj18 = { label: null, IconComponent: null };
    const intl24 = tmp8(tmp3[39]).intl;
    obj18.label = intl24.string(tmp8(tmp3[39]).t.rBIGBL);
    obj18.IconComponent = tmp8(tmp3[47]).ThreadIcon;
    props4 = getProps(obj18);
    const obj19 = { label: null, IconComponent: null };
    const intl25 = tmp8(tmp3[39]).intl;
    obj19.label = intl25.string(tmp8(tmp3[39]).t["39d0Wj"]);
    obj19.IconComponent = tmp8(tmp3[47]).ThreadIcon;
    const props5 = getProps(obj19);
    const obj20 = { label: null, IconComponent: null };
    const intl26 = tmp8(tmp3[39]).intl;
    obj20.label = intl26.string(tmp8(tmp3[39]).t["+TSRGD"]);
    obj20.IconComponent = tmp8(tmp3[48]).ChatArrowRightIcon;
    const props6 = getProps(obj20);
    const obj21 = { label: null, IconComponent: null };
    const intl27 = tmp8(tmp3[39]).intl;
    obj21.label = intl27.string(tmp8(tmp3[39]).t.JrGD7E);
    obj21.IconComponent = tmp8(tmp3[41]).CopyIcon;
    const props7 = getProps(obj21);
    const obj22 = { label: null, IconComponent: null };
    const intl28 = tmp8(tmp3[39]).intl;
    obj22.label = intl28.string(tmp8(tmp3[39]).t.RpE9k7);
    obj22.IconComponent = tmp8(tmp3[49]).ChatMarkUnreadIcon;
    props8 = getProps(obj22);
    const obj23 = { label: null, IconComponent: null };
    const intl29 = tmp8(tmp3[39]).intl;
    obj23.label = intl29.string(tmp8(tmp3[39]).t.grdwwt);
    obj23.IconComponent = tmp8(tmp3[50]).ClockXIcon;
    const props9 = getProps(obj23);
    const obj24 = { label: null, IconComponent: null };
    const intl30 = tmp8(tmp3[39]).intl;
    obj24.label = intl30.string(tmp8(tmp3[39]).t.gHp0C4);
    obj24.IconComponent = tmp8(tmp3[51]).ReactionIcon;
    const props10 = getProps(obj24);
    const obj25 = { label: null, IconComponent: null };
    const intl31 = tmp8(tmp3[39]).intl;
    obj25.label = intl31.string(tmp8(tmp3[39]).t.MFGE51);
    obj25.IconComponent = tmp8(tmp3[52]).AnnouncementsIcon;
    const props11 = getProps(obj25);
    const obj26 = { label: null, IconComponent: null };
    const intl32 = tmp8(tmp3[39]).intl;
    obj26.label = intl32.string(tmp8(tmp3[39]).t.CvQ18w);
    obj26.IconComponent = tmp8(tmp3[53]).PinIcon;
    props12 = getProps(obj26);
    const obj27 = { label: null, IconComponent: null };
    const intl33 = tmp8(tmp3[39]).intl;
    obj27.label = intl33.string(tmp8(tmp3[39]).t["Bse+F/"]);
    obj27.IconComponent = tmp8(tmp3[53]).PinIcon;
    props13 = getProps(obj27);
    const obj28 = { label: null, IconComponent: null };
    const intl34 = tmp8(tmp3[39]).intl;
    obj28.label = intl34.string(tmp8(tmp3[39]).t["lE/PG3"]);
    obj28.IconComponent = tmp8(tmp3[54]).StampIcon;
    props14 = getProps(obj28);
    const obj29 = { label: null, IconComponent: null };
    const intl35 = tmp8(tmp3[39]).intl;
    obj29.label = intl35.string(tmp8(tmp3[39]).t["2km5Gf"]);
    obj29.IconComponent = tmp8(tmp3[55]).StampXIcon;
    const props15 = getProps(obj29);
    const obj30 = { label: null, IconComponent: null };
    const intl36 = tmp8(tmp3[39]).intl;
    obj30.label = intl36.string(tmp8(tmp3[39]).t.tpxJto);
    obj30.IconComponent = tmp8(tmp3[56]).BookmarkOutlineIcon;
    props16 = getProps(obj30);
    const obj31 = { label: null, IconComponent: null };
    const intl37 = tmp8(tmp3[39]).intl;
    obj31.label = intl37.string(tmp8(tmp3[39]).t.SvXS1Z);
    obj31.IconComponent = tmp8(tmp3[57]).BookmarkIcon;
    const props17 = getProps(obj31);
    const obj32 = { label: null, IconComponent: null, arrow: true };
    const intl38 = tmp8(tmp3[39]).intl;
    obj32.label = intl38.string(tmp8(tmp3[39]).t.mJ3P0N);
    obj32.IconComponent = tmp8(tmp3[58]).ClockIcon;
    const props18 = getProps(obj32);
    const obj33 = { label: null, IconComponent: null, arrow: true };
    const intl39 = tmp8(tmp3[39]).intl;
    obj33.label = intl39.string(tmp8(tmp3[39]).t.vrbqs1);
    obj33.IconComponent = tmp8(tmp3[58]).ClockIcon;
    const props19 = getProps(obj33);
    const obj34 = { label: null, IconComponent: null, arrow: true };
    const intl40 = tmp8(tmp3[39]).intl;
    obj34.label = intl40.string(tmp8(tmp3[39]).t.PHjkRE);
    obj34.IconComponent = tmp8(tmp3[59]).RobotIcon;
    const props20 = getProps(obj34);
    const obj35 = { label: null, IconComponent: null };
    const intl41 = tmp8(tmp3[39]).intl;
    obj35.label = intl41.string(tmp8(tmp3[39]).t["g33r/P"]);
    obj35.IconComponent = tmp8(tmp3[60]).ChatIcon;
    const props21 = getProps(obj35);
    const obj36 = { label: null, IconComponent: null };
    const intl42 = tmp8(tmp3[39]).intl;
    obj36.label = intl42.string(tmp8(tmp3[39]).t.P8tvKG);
    obj36.IconComponent = tmp8(tmp3[61]).AtIcon;
    const props22 = getProps(obj36);
    const obj38 = { label: null, IconComponent: null };
    const intl43 = tmp8(tmp3[39]).intl;
    obj38.label = intl43.string(tmp8(tmp3[39]).t["S/xNKV"]);
    obj38.IconComponent = tmp8(tmp3[62]).DownloadIcon;
    const props23 = getProps(obj38);
    const obj39 = { label: null, IconComponent: null };
    const intl44 = tmp8(tmp3[39]).intl;
    obj39.label = intl44.string(tmp8(tmp3[39]).t.tvUqWn);
    obj39.IconComponent = tmp8(tmp3[41]).CopyIcon;
    const props24 = getProps(obj39);
    const obj40 = { label: null, IconComponent: null };
    const intl45 = tmp8(tmp3[39]).intl;
    obj40.label = intl45.string(tmp8(tmp3[39]).t.JVuuz3);
    obj40.IconComponent = tmp8(tmp3[62]).DownloadIcon;
    const props25 = getProps(obj40);
    const obj41 = { label: null, IconComponent: null };
    const intl46 = tmp8(tmp3[39]).intl;
    obj41.label = intl46.string(tmp8(tmp3[39]).t.vbAEaA);
    obj41.IconComponent = tmp8(tmp3[62]).DownloadIcon;
    const props26 = getProps(obj41);
    try {
      let mediaUrl;
      if (selectedMedia != null) {
        mediaUrl = selectedMedia.mediaUrl;
      }
      let uRL = null;
      if (null != mediaUrl) {
        const _URL = URL;
        uRL = new URL(selectedMedia.mediaUrl);
      }
      let mediaType;
      if (selectedMedia != null) {
        mediaType = selectedMedia.mediaType;
      }
      let isMatch = "image" === mediaType;
      if (isMatch) {
        isMatch = null != tmp63;
      }
      if (isMatch) {
        isMatch = "cdn.discordapp.com" === tmp63.hostname;
      }
      if (isMatch) {
        isMatch = /\.(png|jpe?g|webp|avif|bmp|svg)(\?|$)/i.test(uRL.pathname);
        const obj17 = /\.(png|jpe?g|webp|avif|bmp|svg)(\?|$)/i;
      }
      const intl = tmp8(tmp3[39]).intl;
      const t = tmp8(tmp3[39]).t;
      if (tmp68) {
        let v8xHmxo = t["8xHmxo"];
      } else {
        v8xHmxo = t["92CPQ+"];
      }
      const obj42 = { label: intl.string(v8xHmxo), IconComponent: tmp8(tmp3[43]).LinkIcon };
      const props27 = getProps(obj42);
      const obj43 = { label: null, IconComponent: null };
      const intl2 = tmp8(tmp3[39]).intl;
      obj43.label = intl2.string(tmp8(tmp3[39]).t.Xrt5Po);
      obj43.IconComponent = tmp8(tmp3[43]).LinkIcon;
      const props28 = getProps(obj43);
      const obj44 = { label: null, IconComponent: null, arrow: true };
      const intl3 = tmp8(tmp3[39]).intl;
      obj44.label = intl3.string(tmp8(tmp3[39]).t.Rjezbz);
      obj44.IconComponent = tmp8(tmp3[58]).ClockIcon;
      const props29 = getProps(obj44);
      const obj45 = { label: null, IconComponent: null };
      const intl4 = tmp8(tmp3[39]).intl;
      obj45.label = intl4.string(tmp8(tmp3[39]).t.zBoHlf);
      obj45.IconComponent = tmp8(tmp3[63]).IdIcon;
      const props30 = getProps(obj45);
      if (length > 1) {
        const intl6 = tmp8(tmp3[39]).intl;
        let stringResult = intl6.string(tmp8(tmp3[39]).t.wUIMqa);
      } else {
        const intl5 = tmp8(tmp3[39]).intl;
        stringResult = intl5.string(tmp8(tmp3[39]).t["4sxKOb"]);
      }
      const obj46 = { label: stringResult, IconComponent: tmp8(tmp3[64]).XSmallBoldIcon, variant: "danger" };
      const props31 = getProps(obj46);
      const obj47 = { label: null, IconComponent: null, variant: "danger" };
      const intl7 = tmp8(tmp3[39]).intl;
      obj47.label = intl7.string(tmp8(tmp3[39]).t.ZbtGBm);
      obj47.IconComponent = tmp8(tmp3[42]).TrashIcon;
      const props32 = getProps(obj47);
      const obj48 = { label: null, IconComponent: null, variant: "danger" };
      const intl8 = tmp8(tmp3[39]).intl;
      obj48.label = intl8.string(tmp8(tmp3[39]).t.kFwAsa);
      obj48.IconComponent = tmp8(tmp3[42]).TrashIcon;
      const props33 = getProps(obj48);
      const obj49 = { label: null, IconComponent: null, variant: "danger" };
      const intl9 = tmp8(tmp3[39]).intl;
      obj49.label = intl9.string(tmp8(tmp3[39]).t["+78Pfm"]);
      obj49.IconComponent = tmp8(tmp3[65]).FlagIcon;
      const props34 = getProps(obj49);
      const obj50 = { label: null, variant: "danger", IconComponent: null };
      const intl10 = tmp8(tmp3[39]).intl;
      obj50.label = intl10.string(tmp8(tmp3[39]).t.n5EBAJ);
      obj50.IconComponent = tmp8(tmp3[66]).ClydeIcon;
      const props35 = getProps(obj50);
      const obj51 = { label: null, IconComponent: null, disabled: null };
      const intl11 = tmp8(tmp3[39]).intl;
      obj51.label = intl11.string(tmp(tmp3[67])["1D+vqy"]);
      obj51.IconComponent = tmp8(tmp3[65]).FlagIcon;
      obj51.disabled = stateFromStores;
      const props36 = getProps(obj51);
      const obj52 = { label: null, IconComponent: null };
      const intl12 = tmp8(tmp3[39]).intl;
      obj52.label = intl12.string(tmp8(tmp3[39]).t.ZH7P2h);
      obj52.IconComponent = tmp8(tmp3[68]).ImageWarningIcon;
      const props37 = getProps(obj52);
      const obj53 = { label: null, IconComponent: null, variant: "danger" };
      const intl13 = tmp8(tmp3[39]).intl;
      obj53.label = intl13.string(tmp8(tmp3[39]).t.xwMqD7);
      obj53.IconComponent = tmp8(tmp3[42]).TrashIcon;
      const props38 = getProps(obj53);
      set = (() => {
        let hasFlagResult = "Preview" === actionSheetSource;
        if (!hasFlagResult) {
          hasFlagResult = FlagUtils.hasFlag(message.flags, constants2.EPHEMERAL);
        }
        items = [];
        if (hasFlagResult) {
          items.push(
            props4,
            props8,
            props16,
            props17,
            props18,
            props19,
            props31,
            props38,
            props,
            props1,
            props22,
            props21,
            props20,
            props32,
          );
        }
        let tmp22 = closure_10;
        if (closure_10) {
          tmp22 = !FlagUtils.hasFlag(message.flags, constants2.EPHEMERAL);
        }
        if (!tmp22) {
          items.push(
            props,
            props1,
            props2,
            props31,
            props33,
            props38,
            props11,
            props12,
            props13,
            props14,
            props15,
            props8,
            props22,
            props20,
            props32,
          );
        }
        if (obj3.hasFlag(message.flags, constants2.EPHEMERAL)) {
          items.push(props3, props2, props28, props34, props35, props36);
        }
        obj3 = FlagUtils;
        return new Set(items);
      })();
      const items10 = [];
      if ("Preview" === tmp5) {
        items10.unshift(props6);
      }
      if (canStartPublicThread) {
        items10.unshift(props4);
      } else if (message.hasFlag(tmp28.HAS_THREAD)) {
        items10.unshift(props5);
      }
      items10.unshift(props28);
      if (setting) {
        items10.unshift(props30);
      }
      if (isReportToModEnabled) {
        if (tmp8Result24.canReportMessageToMods(message)) {
          items10.unshift(props35);
          items10.unshift(props36);
        }
        items10.unshift(props8);
        let isPrivateResult = tmp14;
        if (!tmp14) {
          isPrivateResult = tmp13;
        }
        if (!isPrivateResult) {
          isPrivateResult = channel.isPrivate();
        }
        if (!isPrivateResult) {
          isPrivateResult = obj8.can(tmp24.READ_MESSAGE_HISTORY, channel);
        }
        if (isPrivateResult) {
          if (!tmp13) {
            let tmp113 = props16;
            if (tmp14) {
              tmp113 = props17;
            }
            items10.unshift(tmp113);
          }
          let tmp115 = props18;
          if (tmp13) {
            tmp115 = props19;
          }
          items10.unshift(tmp115);
        }
        if (canDeleteOwnMessageResult) {
          items10.unshift(props31);
        }
        let hasItem1 = !canResult;
        if (!canResult) {
          hasItem1 = !message.canDeleteOwnMessage(id1);
        }
        if (!hasItem1) {
          const UNDELETABLE = props15.UNDELETABLE;
          hasItem1 = UNDELETABLE.has(message.type);
        }
        if (!hasItem1) {
          items10.unshift(props38);
        }
        let tmp122 = tmp(tmp3[30])(message, id1);
        if (tmp122) {
          tmp122 = !isNonModInLockedThread;
        }
        if (tmp122) {
          items10.unshift(props);
        }
        if (tmp31) {
          items10.unshift(props11);
        }
        let isPrivateResult1 = channel.isPrivate();
        if (isPrivateResult1) {
          isPrivateResult1 = !tmp126;
        }
        if (!isPrivateResult1) {
          isPrivateResult1 = true === isNonUserBotResult;
        }
        if (!isPrivateResult1) {
          let canResult2 = obj8.can(tmp24.SEND_MESSAGES, channel);
          if (!canResult2) {
            canResult2 = tmp126;
          }
          if (canResult2) {
            items10.unshift(props22);
          }
          let id3;
          if (user != null) {
            id3 = user.id;
          }
          if (id1 !== id3) {
            items10.unshift(props21);
          }
        }
        if (tmp30) {
          let tmp132 = props12;
          if (message.pinned) {
            tmp132 = props13;
          }
          items10.unshift(tmp132);
        }
        if (canToggleGuildOfficialMessages) {
          let tmp136 = props14;
          if (tmp8Result25.hasFlag(message.flags, tmp28.IS_GUILD_OFFICIAL)) {
            tmp136 = props15;
          }
          items10.unshift(tmp136);
          tmp8Result25 = tmp8(tmp3[27]);
        }
        let tmp138 = null != allTextDisplayContent;
        if (tmp138) {
          tmp138 = allTextDisplayContent.length > 0;
        }
        if (tmp138) {
          items10.unshift(props7);
        }
        if (canReplyToMessage) {
          items10.unshift(props2);
        }
        if (canForwardMessage) {
          items10.unshift(props3);
        }
        let sourceType;
        if (selectedMedia != null) {
          sourceType = selectedMedia.sourceType;
        }
        let tmp143 = "attachment" !== sourceType;
        if (!tmp143) {
          let tmp144 = "image" !== selectedMedia.mediaType;
          if (tmp144) {
            tmp144 = "video" !== selectedMedia.mediaType;
          }
          tmp143 = tmp144;
        }
        if (!tmp143) {
          tmp143 = !tmp(tmp3[30])(message, id1);
        }
        if (!tmp143) {
          tmp143 = isNonModInLockedThread;
        }
        if (!tmp143) {
          const attachments = message.attachments;
          tmp143 = !attachments.some((id) => id.id === selectedMedia.source.id);
        }
        if (!tmp143) {
          items10.unshift(props1);
        }
        let tmp147 = null == selectedMedia;
        if (!tmp147) {
          tmp147 = tmpResultResult;
        }
        if (!tmp147) {
          items10.unshift(props27);
          if ("image" === selectedMedia.mediaType) {
            items10.unshift(props23, props24);
          } else {
            if ("video" === selectedMedia.mediaType) {
              if (!tmp8Result26.isWebPlayerVideoUrl(selectedMedia.mediaUrl)) {
                items10.unshift(props25);
              }
              tmp8Result26 = tmp8(tmp3[71]);
            }
            let tmp152 = "audio" !== selectedMedia.mediaType;
            if (tmp152) {
              tmp152 = "file" !== selectedMedia.mediaType;
            }
            if (!tmp152) {
              items10.unshift(props26);
            }
          }
          if (tmp8Result27.messageHasObscurableMedia(message)) {
            items10.unshift(props37);
          }
          let tmp158 = "attachment" === selectedMedia.sourceType;
          if (tmp158) {
            tmp158 = tmp50;
          }
          if (tmp158) {
            items10.unshift(props33);
          }
          tmp8Result27 = tmp8(tmp3[72]);
        }
        let tmp160 = message.reactions.length > 0;
        if (tmp160) {
          const isPollResult = message.isPoll();
          let hasNonVoteReactionsResult = !isPollResult;
          if (isPollResult) {
            hasNonVoteReactionsResult = tmp8(tmp3[73]).hasNonVoteReactions(message);
            const tmp8Result28 = tmp8(tmp3[73]);
          }
          tmp160 = hasNonVoteReactionsResult;
        }
        if (tmp160) {
          items10.unshift(props10);
          if (canResult) {
            items10.unshift(props32);
          }
        }
        for (const item10628 of tmp20) {
          if (item10628 === require("usePollMessageContextItemTypes").PollMessageContextItemTypes.END_EARLY) {
            let arr74 = items10.unshift(props9);
          }
          continue;
        }
        items10.unshift(props20);
        tmp8Result24 = tmp8(tmp3[69]);
        if (obj37.canViewInteractionInfo(message)) {
          items10.unshift(props29);
        }
        const _Set = Set;
        set = new Set(items10.filter((item) => !set.has(item)));
        const items11 = [props, props1, props2, props3, props4];
        const items12 = [items11, ,];
        const items13 = [
          props6,
          props5,
          props7,
          props8,
          props9,
          props10,
          props11,
          props12,
          props13,
          props14,
          props15,
          props16,
          props17,
          props18,
          props19,
          props20,
          props21,
          props22,
          props23,
          props24,
          props25,
          props26,
          props27,
          props28,
          props29,
          props30,
        ];
        items12[1] = items13;
        const items14 = [props31, props32, props33, props34, props35, props36, props37, props38];
        items12[2] = items14;
        let mapped = items12.map((arr) => arr.filter((item) => set.has(item)));
        return render(mapped.filter((item) => item.length > 0));
      }
      let canReportUserResult = null != user;
      if (canReportUserResult) {
        canReportUserResult = tmp8(tmp3[70]).canReportUser(user);
        const tmp8Result29 = tmp8(tmp3[70]);
      }
      if (canReportUserResult) {
        canReportUserResult = tmp8(tmp3[70]).canReportMessage(message);
        const tmp8Result30 = tmp8(tmp3[70]);
      }
      if (canReportUserResult) {
        items10.unshift(props34);
      }
      tmp68 = isMatch;
    } catch (err) {}
  }
  const tmp8Result23 = tmp8(tmp3[31]);
}
