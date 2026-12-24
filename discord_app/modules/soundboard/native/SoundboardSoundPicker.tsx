// discord_app/modules/soundboard/native/SoundboardSoundPicker.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import HapticUtils from "../../haptics/HapticUtils.native.tsx";
import haptics_HapticFeedbackTypesDefault from "../../haptics/HapticFeedbackTypes.tsx";
import SoundboardTypes from "../SoundboardTypes.tsx";
import searchSounds from "../searchSounds.tsx";
import SoundboardSoundPickerList from "SoundboardSoundPickerList.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import RTCConnectionStore from "../../../stores/RTCConnectionStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
const View = fn(17).View;
const ExpressionPickerStore = fn(19284);
({ setSearchQuery: closure_6, useExpressionPickerStore: metroImportDefault } = ExpressionPickerStore);
let SoundboardPickerType = fn(6910).SoundboardPickerType;
const EXPRESSION_FOOTER_HEIGHT = fn(1071).EXPRESSION_FOOTER_HEIGHT;
const jsxProd = fn(21);
({ jsx: closure_12, jsxs: map1 } = jsxProd);
const createStyles = fn(5398);
let obj = {
  title: { marginBottom: 8 },
  container: { flex: 1, alignItems: "center" },
  header: {
    paddingHorizontal: fn(19285).SOUND_ROW_HORIZONTAL_PADDING,
    padding: nativeDefault.space.PX_8,
    width: "100%",
  },
  body: { flex: 1, width: "100%" },
};
let closure_14 = createStyles.createStyles(obj);
let obj3 = {
  paddingHorizontal: fn(19285).SOUND_ROW_HORIZONTAL_PADDING,
  padding: nativeDefault.space.PX_8,
  width: "100%",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/soundboard/native/SoundboardSoundPicker.tsx");

export default noop.memo(function SoundboardSoundPicker(onPressSound) {
  const channel = onPressSound.channel;
  ({ analyticsSource, startExpanded } = onPressSound);
  if (startExpanded === undefined) {
    startExpanded = true;
  }
  let stateFromStores;
  let categories;
  let availableSounds;
  c7 = undefined;
  let sum1;
  let ref1;
  SoundboardPickerType = undefined;
  let ref2;
  let callback1;
  const tmp = closure_14();
  [tmp4, tmp5] = categories(availableSounds.useState(0), 2);
  const ref = availableSounds.useRef(null);
  const tmp2 = categories;
  const tmp3 = categories(availableSounds.useState(0), 2);
  const sharedValue = channel(stateFromStores[12]).useSharedValue(0);
  const obj2 = channel(stateFromStores[12]);
  items = [ref1];
  stateFromStores = channel(stateFromStores[13]).useStateFromStores(items, () => ref1.getCurrentUser());
  const obj3 = channel(stateFromStores[13]);
  const items1 = [sum1];
  const stateFromStores1 = channel(stateFromStores[13]).useStateFromStores(items1, () => sum1.getMediaSessionId());
  let tmp13 = ref(stateFromStores[14])(channel, { filterOutEmptyCurrentGuild: true });
  categories = tmp13.categories;
  availableSounds = tmp13.availableSounds;
  let tmp14 = ref(stateFromStores[15])();
  const isNewSound = tmp14.isNewSound;
  const items2 = [categories, isNewSound];
  const memo = availableSounds.useMemo(() => {
    const map = new Map();
    const iter = categories[Symbol.iterator]();
    while (iter !== undefined) {
      ({ categoryInfo, items } = nextResult);
      if (categoryInfo.type === SoundboardTypes.SoundboardSoundGridSectionType.GUILD) {
        let num = 0;
        for (const item10029 of items) {
          let tmp10 = item10029.type === SoundboardTypes.SoundboardSoundItemType.SOUND;
          if (tmp10) {
            tmp10 = isNewSound(item10029.sound);
          }
          if (tmp10) {
            num = num + 1;
          }
          continue;
        }
        if (num > 0) {
          let result = map.set(categoryInfo.guild.id, num);
        }
      }
      continue;
    }
    return map;
  }, items2);
  const SoundboardNewSoundsBadgeMobileExperiment = channel(
    stateFromStores[17],
  ).SoundboardNewSoundsBadgeMobileExperiment;
  const tmp17 =
    SoundboardNewSoundsBadgeMobileExperiment.useConfig(
      { location: "SoundboardSoundPicker" },
      { autoTrackExposure: memo.size > 0 },
    ).enabled && memo.size > 0;
  closure_6 = tmp17;
  const tmp18 = c7((searchQuery) => searchQuery.searchQuery);
  const obj4 = channel(stateFromStores[13]);
  const tmp7Result = channel(stateFromStores[18]);
  [tmp20, c7] = tmp2(
    availableSounds.useState(
      channel(stateFromStores[18]).searchSounds(tmp18, availableSounds, stateFromStores, channel),
    ),
    2,
  );
  const tmp2Result = tmp2(
    availableSounds.useState(
      channel(stateFromStores[18]).searchSounds(tmp18, availableSounds, stateFromStores, channel),
    ),
    2,
  );
  const searchCategories = channel(stateFromStores[14]).useSearchCategories(categories, tmp20, tmp18);
  const sum = ref2 + tmp12(tmp8[19])({ isKeyboardAwareOnAndroid: false }).insets.bottom;
  sum1 = sum + tmp12(tmp8[11]).space.PX_16;
  const tmp7Result6 = channel(stateFromStores[14]);
  if (analyticsSource === ref(stateFromStores[21]).VOICE_PANEL_DOCK) {
    const items3 = [tmp12(tmp8[21]).VOICE_PANEL_DOCK];
    let items4 = items3;
  } else {
    items4 = [];
  }
  const items5 = [channel, stateFromStores, availableSounds];
  const callback = obj.useCallback((arg0) => {
    timestampProducer(arg0);
    _undefined(searchSounds.searchSounds(arg0, availableSounds, stateFromStores, channel));
  }, items5);
  const obj5 = { type: null, name: null, properties: null };
  const tmp12Result = ref(stateFromStores[20]);
  obj5.type = channel(stateFromStores[23]).ImpressionTypes.HALFSHEET;
  obj5.name = channel(stateFromStores[23]).ImpressionNames.SOUNDBOARD_POPOUT;
  obj5.properties = {
    source: analyticsSource,
    guild_id: channel.guild_id,
    media_session_id: stateFromStores1,
    type: SoundboardPickerType.FULL_PICKER,
    premium_default_sounds_shown: false,
  };
  ref(stateFromStores[22])(obj5);
  const obj6 = {
    source: analyticsSource,
    guild_id: channel.guild_id,
    media_session_id: stateFromStores1,
    type: SoundboardPickerType.FULL_PICKER,
    premium_default_sounds_shown: false,
  };
  const tmp12Result3 = ref(stateFromStores[22]);
  const sharedValue1 = channel(stateFromStores[12]).useSharedValue(-1);
  ref1 = obj.useRef(null);
  SoundboardPickerType = obj.useRef(startExpanded);
  ref2 = obj.useRef(null);
  const items6 = [categories, isNewSound, sum1, tmp17];
  callback1 = obj.useCallback((arg0) => {
    closure_0 = arg0;
    setImmediate(() => {
      let tmp4 = null != ref.current;
      if (tmp4) {
        tmp4 = null != tmp2;
      }
      if (tmp4) {
        const obj = SoundboardSoundPickerList;
        const current = ref.current;
        let tmp9;
        if (closure_6) {
          tmp9 = isNewSound;
        }
        const result = obj.scrollToSoundboardCategory(current, tmp2, closure_0, sum1, tmp9);
        const result1 = HapticUtils.triggerHapticFeedback(haptics_HapticFeedbackTypesDefault.IMPACT_LIGHT);
        const tmp5Result = HapticUtils;
      }
    });
  }, items6);
  const items7 = [callback1];
  const items8 = [callback1];
  const callback2 = obj.useCallback((current) => {
    timestampProducer("");
    if (ref.current) {
      callback1(current);
    } else {
      closure_11.current = current;
      current = ref1.current;
      if (current != null) {
        current.expandActionSheet();
      }
    }
  }, items7);
  const callback3 = obj.useCallback(() => {
    closure_10.current = true;
    const current = ref2.current;
    ref2.current = null;
    if (null != current) {
      callback1(current);
    }
  }, items8);
  const tmp7Result7 = channel(stateFromStores[12]);
  const sharedValue2 = channel(stateFromStores[12]).useSharedValue(false);
  const obj7 = {
    value: tmp12Result(items4, ref(stateFromStores[21]).SOUNDBOARD_ACTION_SHEET).analyticsLocations,
    children: null,
  };
  const tmp7Result8 = channel(stateFromStores[12]);
  let isIOSResult = channel(stateFromStores[27]).isIOS();
  if (isIOSResult) {
    const obj8 = {
      animatedSheetIndex: sharedValue1,
      portalHostName: "soundboard-footer",
      followSystemKeyboard: true,
      constrainToActionSheet: true,
    };
    isIOSResult = callback1(tmp12(tmp8[28]), obj8);
  }
  const items9 = [isIOSResult];
  const obj9 = {
    ref: ref1,
    onExpand: callback3,
    animatedIndex: sharedValue1,
    scrollable: true,
    startExpanded,
    footer: null,
    children: null,
  };
  const tmp7Result9 = channel(stateFromStores[27]);
  let tmp37;
  if (tmp7Result10.isAndroid()) {
    tmp37 = callback1(tmp7(tmp8[30]).PortalHost, { name: "soundboard-footer" });
  }
  obj9.footer = tmp37;
  const obj10 = { style: tmp.container, children: null };
  const obj11 = { accessibilityRole: "header", variant: "heading-lg/semibold", style: tmp.title, children: null };
  const intl = tmp7(tmp8[32]).intl;
  obj11.children = intl.string(channel(stateFromStores[32]).t.ABjMWI);
  const items10 = [callback1(channel(stateFromStores[31]).Text, obj11), , ,];
  const obj12 = { style: tmp.header, children: null };
  const obj13 = { size: "md", placeholder: null, onChange: null };
  const intl2 = tmp7(tmp8[32]).intl;
  obj13.placeholder = intl2.string(channel(stateFromStores[32]).t.sKt3xS);
  obj13.onChange = callback;
  obj12.children = callback1(channel(stateFromStores[33]).SearchBar, obj13);
  items10[1] = callback1(isNewSound, obj12);
  const tmp39 = callback1;
  tmp7Result10 = channel(stateFromStores[27]);
  items10[2] = callback1(isNewSound, {
    style: tmp.body,
    children: callback1(channel(stateFromStores[24]).SoundboardSoundPickerList, {
      listRef: ref,
      channel,
      insetBottom: sum1,
      scrollPosition: sharedValue,
      setCategoryIndex: tmp5,
      categories: searchCategories,
      shouldShowPremiumUpsell: sharedValue2,
      newSoundCountsByGuildId: memo,
      showNewSoundBadges: tmp17,
      isNewSound,
      onGuildSoundsSeen: tmp14.markGuildSeen,
      onPressSound: onPressSound.onPressSound,
    }),
  });
  items10[3] = callback1(ref(stateFromStores[34]), { shouldShow: sharedValue2 });
  obj10.children = items10;
  const items11 = [closure_13(isNewSound, obj10)];
  const obj15 = {
    guildId: channel.guild_id,
    categories,
    categoryIndex: tmp4,
    newSoundCountsByGuildId: null,
    onPressCategory: null,
  };
  let tmp41;
  const obj14 = {
    style: tmp.body,
    children: callback1(channel(stateFromStores[24]).SoundboardSoundPickerList, {
      listRef: ref,
      channel,
      insetBottom: sum1,
      scrollPosition: sharedValue,
      setCategoryIndex: tmp5,
      categories: searchCategories,
      shouldShowPremiumUpsell: sharedValue2,
      newSoundCountsByGuildId: memo,
      showNewSoundBadges: tmp17,
      isNewSound,
      onGuildSoundsSeen: tmp14.markGuildSeen,
      onPressSound: onPressSound.onPressSound,
    }),
  };
  if (tmp17) {
    tmp41 = memo;
  }
  obj15.newSoundCountsByGuildId = tmp41;
  obj15.onPressCategory = callback2;
  items11[1] = tmp39(ref(stateFromStores[35]), obj15);
  obj9.children = items11;
  items9[1] = closure_13(channel(stateFromStores[29]).BottomSheet, obj9);
  obj7.children = items9;
  return closure_13(channel(stateFromStores[20]).AnalyticsLocationProvider, obj7);
});
