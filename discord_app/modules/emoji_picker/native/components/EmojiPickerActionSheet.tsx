// discord_app/modules/emoji_picker/native/components/EmojiPickerActionSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import Search_SearchBar from "../../../../design/components/Search/native/SearchBar.native.tsx";
import EmojiPickerUtils from "../../EmojiPickerUtils.tsx";
import openEmojiPickerActionSheet from "../openEmojiPickerActionSheet.tsx";
import DoubleTapReminderToast from "../../../double_tap_to_react/native/DoubleTapReminderToast.tsx";
import BurstReactionToggleDefault from "../../../reactions/native/BurstReactionToggle.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../stores/UserStore.tsx";

require = fn;
const View = fn(17).View;
const EmojiPickerSource = fn(10934).EmojiPickerSource;
const EXPRESSION_FOOTER_HEIGHT = fn(1071).EXPRESSION_FOOTER_HEIGHT;
const EmojiIntention = fn(1392).EmojiIntention;
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11 } = jsxProd);
const EmojiPickerActionSheet = "EmojiPickerActionSheet";
const createStyles = fn(5218);
let obj2 = {
  header: { flexDirection: "column" },
  searchContainer: { display: "flex", flexDirection: "row", marginBottom: -nativeDefault.space.PX_16 },
  content: null,
  background: null,
  headerText: null,
  headerSpacer: null,
  burstReaction: null,
};
let obj3 = { display: "flex", flexDirection: "row", marginBottom: -nativeDefault.space.PX_16 };
obj2.content = {
  paddingHorizontal: nativeDefault.space.PX_8,
  backgroundColor: nativeDefault.colors.MOBILE_EXPRESSION_PICKER_BACKGROUND_DEFAULT,
};
let obj4 = {
  paddingHorizontal: nativeDefault.space.PX_8,
  backgroundColor: nativeDefault.colors.MOBILE_EXPRESSION_PICKER_BACKGROUND_DEFAULT,
};
obj2.background = { backgroundColor: nativeDefault.colors.MOBILE_EXPRESSION_PICKER_BACKGROUND_DEFAULT };
let obj5 = { backgroundColor: nativeDefault.colors.MOBILE_EXPRESSION_PICKER_BACKGROUND_DEFAULT };
obj2.headerText = { flexDirection: "column", alignItems: "center", marginBottom: nativeDefault.space.PX_16 };
let obj6 = { flexDirection: "column", alignItems: "center", marginBottom: nativeDefault.space.PX_16 };
obj2.headerSpacer = { marginTop: nativeDefault.space.PX_8 };
let obj7 = { marginTop: nativeDefault.space.PX_8 };
obj2.burstReaction = { borderColor: nativeDefault.colors.BACKGROUND_BRAND };
let closure_13 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/emoji_picker/native/components/EmojiPickerActionSheet.tsx");

export default function EmojiPickerActionSheet(onClose) {
  onClose = onClose.onClose;
  ({ channel, guildId, onPressEmoji } = onClose);
  const pickerIntention = onClose.pickerIntention;
  let flag = onClose.autoFocus;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = onClose.startExpanded;
  if (flag2 === undefined) {
    flag2 = true;
  }
  const source = onClose.source;
  const bypassPremiumEmojiEntitlement = onClose.bypassPremiumEmojiEntitlement;
  c5 = undefined;
  let handleTextChange;
  let ref2;
  let memo1;
  ({ analyticsObject, messageId } = onClose);
  let tmp = closure_13();
  noop = tmp;
  [tmp5, c5] = source(noop.useState(onClose(pickerIntention[10]).ReactionTypes.NORMAL), 2);
  const tmp6 = tmp5 === onClose(pickerIntention[10]).ReactionTypes.BURST;
  closure_6 = tmp6;
  let ref = noop.useRef(null);
  const tmp4 = source(noop.useState(onClose(pickerIntention[10]).ReactionTypes.NORMAL), 2);
  const sharedValue = onClose(pickerIntention[11]).useSharedValue(0);
  const ref1 = noop.useRef(flag2);
  let obj2 = onClose(pickerIntention[11]);
  const emojiCategories = onClose(pickerIntention[12]).useEmojiCategories(pickerIntention, channel, {
    guildId,
    bypassPremiumEmojiEntitlement,
  });
  let bottom = onPressEmoji(pickerIntention[13])().insets.bottom;
  const bottom2 = onPressEmoji(pickerIntention[14])().bottom;
  let obj3 = onClose(pickerIntention[12]);
  if (obj4.isAndroid()) {
    bottom = bottom2;
  }
  const sum = bottom + bottom2;
  const sum1 = sum + tmp11(tmp3[9]).space.PX_16;
  obj4 = onClose(pickerIntention[15]);
  const tmp15 = onPressEmoji(pickerIntention[18])(channel, sharedValue, pickerIntention, bypassPremiumEmojiEntitlement);
  handleTextChange = tmp15.handleTextChange;
  items = [onClose];
  let items1 = [onPressEmoji, tmp6, pickerIntention, source];
  const callback = obj.useCallback(() => {
    if (onClose != null) {
      tmp();
    }
  }, items);
  let items2 = [tmp6, bottom2];
  const callback1 = obj.useCallback((name) => {
    if (onPressEmoji != null) {
      tmp(name, closure_6);
    }
    ActionSheetActionCreatorsDefault.hideActionSheet(openEmojiPickerActionSheet.EMOJI_PICKER_ACTION_SHEET_KEY);
    let tmp7 = pickerIntention !== EmojiIntention.REACTION;
    if (!tmp7) {
      tmp7 = source === EmojiPickerSource.NOTIFICATION;
    }
    if (!tmp7) {
      tmp7 = closure_6;
    }
    if (!tmp7) {
      const result = DoubleTapReminderToast.maybeShowDoubleTapReminderToast(name);
      const tmp5Result = DoubleTapReminderToast;
    }
  }, items1);
  const memo = obj.useMemo(() => {
    let num = 0;
    if (closure_6) {
      num = 2;
    }
    const obj = { marginLeft: num, marginRight: null, paddingLeft: null, paddingRight: null, paddingBottom: null };
    let num2 = 0;
    if (closure_6) {
      num2 = 2;
    }
    obj.marginRight = num2;
    let num3 = 2;
    let num4 = 2;
    if (closure_6) {
      num4 = 0;
    }
    obj.paddingLeft = num4;
    if (closure_6) {
      num3 = 0;
    }
    obj.paddingRight = num3;
    obj.paddingBottom = bottom2;
    return obj;
  }, items2);
  ref = obj.useRef(null);
  obj.useRef(flag);
  const callback2 = obj.useCallback(() => {
    ref1.current = true;
    if (ref2.current) {
      const current = ref.current;
      if (current != null) {
        current.focus();
      }
      tmp.current = false;
    }
  }, []);
  const items3 = [pickerIntention, tmp];
  const callback3 = obj.useCallback(() => {
    const current = ref.current;
    if (current != null) {
      current.setText("");
    }
  }, []);
  memo1 = obj.useMemo(() => {
    let tmp = null;
    if (pickerIntention === EmojiIntention.DEFAULT_REACT_EMOJI) {
      const obj = { style: closure_4.headerText, children: null };
      const obj2 = { variant: "heading-lg/semibold", color: "mobile-text-heading-primary", children: null };
      const intl = util.intl;
      obj2.children = intl.string(util.t.wHTk2C);
      items = [refs(Text_Text.Text, obj2)];
      const obj3 = { variant: "body-sm/medium", color: "text-muted", children: null };
      const intl2 = util.intl;
      obj3.children = intl2.string(util.t.VrWSNn);
      items[1] = refs(Text_Text.Text, obj3);
      obj.children = items;
      tmp = closure_2_11(View, obj);
    }
    return tmp;
  }, items3);
  const items4 = [tmp, handleTextChange, tmp6, pickerIntention, memo1, source];
  const items5 = [tmp6, tmp.burstReaction.borderColor];
  const memo2 = obj.useMemo(() => {
    let obj = { style: closure_4.header, children: null };
    items = [memo1];
    const items1 = [closure_4.searchContainer];
    let headerSpacer = null;
    if (null === memo1) {
      headerSpacer = closure_4.headerSpacer;
    }
    const obj2 = { style: items1, children: null };
    items1[1] = headerSpacer;
    const obj3 = {
      ref,
      size: "md",
      round: true,
      onChange: handleTextChange,
      placeholder: EmojiPickerUtils.getSearchPlaceholder(pickerIntention, currentUser),
    };
    const items2 = [refs(Search_SearchBar.SearchBar, obj3)];
    let tmp4Result = pickerIntention === EmojiIntention.REACTION;
    if (tmp4Result) {
      tmp4Result = source !== EmojiPickerSource.NOTIFICATION;
    }
    if (tmp4Result) {
      const obj5 = {
        onPress() {
          if (obj.isPremium(currentUser.getCurrentUser())) {
            const result = onClose(pickerIntention[29]).triggerHapticFeedback(
              onPressEmoji(pickerIntention[30]).IMPACT_LIGHT,
            );
            const ReactionTypes = onClose(pickerIntention[10]).ReactionTypes;
            closure_1_5(closure_1_6 ? ReactionTypes.NORMAL : ReactionTypes.BURST);
            const tmpResult = onClose(pickerIntention[29]);
          } else {
            return onPressEmoji(pickerIntention[19]).openLazy(
              onClose(pickerIntention[28])(pickerIntention[27], pickerIntention.paths),
              "SuperReactionUpsellActionSheet",
            );
          }
          obj = onClose(pickerIntention[26]);
        },
        isActive: currentUser,
      };
      tmp4Result = refs(BurstReactionToggleDefault, obj5);
    }
    items2[1] = tmp4Result;
    obj2.children = items2;
    items[1] = closure_2_11(View, obj2);
    obj.children = items;
    return closure_2_11(View, obj);
  }, items4);
  const memo3 = obj.useMemo(() => {
    if (closure_6) {
      items = [closure_4.burstReaction.borderColor, nativeDefault.unsafe_rawColors.TRANSPARENT];
      let items1 = items;
    } else {
      items1 = [nativeDefault.unsafe_rawColors.TRANSPARENT, nativeDefault.unsafe_rawColors.TRANSPARENT];
    }
    return items1;
  }, items5);
  const tmp11Result = onPressEmoji(pickerIntention[16]);
  const sharedValue1 = onClose(pickerIntention[11]).useSharedValue(-1);
  ref2 = obj.useRef(null);
  let obj5 = { value: tmp11Result(onPressEmoji(pickerIntention[17]).EMOJI_PICKER).analyticsLocations, children: null };
  const tmp2Result = onClose(pickerIntention[11]);
  let isIOSResult = onClose(pickerIntention[15]).isIOS();
  if (isIOSResult) {
    const obj6 = {
      portalHostName: memo1,
      animatedSheetIndex: sharedValue1,
      followSystemKeyboard: true,
      constrainToActionSheet: true,
    };
    isIOSResult = ref(tmp11(tmp3[31]), obj6);
  }
  const items6 = [isIOSResult];
  const obj7 = {
    backgroundStyles: tmp.background,
    ref: ref2,
    scrollable: true,
    header: memo2,
    footer: null,
    startExpanded: null,
    onDismiss: null,
    animatedIndex: null,
    onExpand: null,
    borderGradient: null,
    contentStyles: null,
    children: null,
  };
  const tmp2Result5 = onClose(pickerIntention[15]);
  let tmp30;
  if (tmp2Result6.isAndroid()) {
    const obj8 = { name: memo1 };
    tmp30 = ref(tmp2(tmp3[33]).PortalHost, obj8);
  }
  obj7.footer = tmp30;
  obj7.startExpanded = flag2;
  obj7.onDismiss = callback;
  obj7.animatedIndex = sharedValue1;
  obj7.onExpand = callback2;
  obj7.borderGradient = memo3;
  const items7 = [tmp.content, { marginBottom: sum }];
  obj7.contentStyles = items7;
  const obj9 = {
    bottomSheetIndex: sharedValue1,
    onPressEmoji: callback1,
    onLongPressEmoji: null,
    emojiPickerListRef: null,
    categories: null,
    categoryIndexActive: null,
    emojis: null,
    emojiPickerIntention: null,
    channel: null,
    guildId: null,
    searchQueryRef: null,
    insetBottom: null,
    analyticsObject: null,
    messageId: null,
    bypassPremiumEmojiEntitlement: null,
  };
  tmp2Result6 = onClose(pickerIntention[15]);
  const tmp33 = ref;
  obj9.onLongPressEmoji = onClose(pickerIntention[35]).openEmojiActionSheet;
  obj9.emojiPickerListRef = ref;
  obj9.categories = emojiCategories;
  obj9.categoryIndexActive = sharedValue;
  obj9.emojis = tmp15.searchResults;
  obj9.emojiPickerIntention = pickerIntention;
  obj9.channel = channel;
  obj9.guildId = guildId;
  obj9.searchQueryRef = tmp15.searchQueryRef;
  obj9.insetBottom = sum1;
  obj9.analyticsObject = analyticsObject;
  obj9.messageId = messageId;
  obj9.bypassPremiumEmojiEntitlement = bypassPremiumEmojiEntitlement;
  const items8 = [ref(onPressEmoji(pickerIntention[34]), obj9)];
  const obj10 = {
    bottomSheetRef: ref2,
    bottomSheetIndex: sharedValue1,
    isSheetExpandedRef: null,
    style: null,
    categories: null,
    categoryIndexActive: null,
    emojiPickerListRef: null,
    portalHostName: null,
    renderAhead: null,
    isSearching: null,
    onClearSearch: null,
  };
  const tmp11Result3 = onPressEmoji(pickerIntention[34]);
  const tmp11Result4 = onPressEmoji(pickerIntention[36]);
  let tmp36;
  if (tmp2Result7.isIOS()) {
    tmp36 = ref1;
  }
  obj10.isSheetExpandedRef = tmp36;
  obj10.style = memo;
  obj10.categories = emojiCategories;
  obj10.categoryIndexActive = sharedValue;
  obj10.emojiPickerListRef = ref;
  obj10.portalHostName = memo1;
  tmp2Result7 = onClose(pickerIntention[15]);
  let str;
  if (tmp2Result8.isIOS()) {
    if (pickerIntention === handleTextChange.STATUS) {
      str = "full";
    }
  }
  obj10.renderAhead = str;
  obj10.isSearching = null != tmp15.searchResults;
  obj10.onClearSearch = callback3;
  items8[1] = tmp33(tmp11Result4, obj10);
  obj7.children = items8;
  items6[1] = ref2(onClose(pickerIntention[32]).BottomSheet, obj7);
  obj5.children = items6;
  return ref2(onClose(pickerIntention[16]).AnalyticsLocationProvider, obj5);
}
