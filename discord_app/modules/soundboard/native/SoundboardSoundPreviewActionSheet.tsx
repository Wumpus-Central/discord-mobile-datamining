// discord_app/modules/soundboard/native/SoundboardSoundPreviewActionSheet.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import SoundboardActionCreators from "../SoundboardActionCreators.tsx";
import SoundboardUtils from "../SoundboardUtils.tsx";
import trackSoundPreviewedDefault from "../trackSoundPreviewed.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import SoundboardStore from "../SoundboardStore.tsx";

require = fn;
const View = fn(17).View;
const AnalyticsObjects = fn(1071).AnalyticsObjects;
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11 } = jsxProd);
const createStyles = fn(5327);
let obj2 = {
  soundPresentation: {
    borderWidth: 2,
    borderColor: "transparent",
    borderRadius: nativeDefault.radii.lg,
    paddingBottom: nativeDefault.space.PX_16,
  },
  soundPresentationPlaying: null,
  emoji: null,
  emojiFastImage: null,
  emojiText: null,
  text: null,
  buttonContainer: null,
  icon: null,
  primaryIcon: null,
};
let obj3 = {
  borderWidth: 2,
  borderColor: "transparent",
  borderRadius: nativeDefault.radii.lg,
  paddingBottom: nativeDefault.space.PX_16,
};
obj2.soundPresentationPlaying = { borderColor: nativeDefault.colors.REDESIGN_INPUT_CONTROL_SELECTED };
let size = { marginTop: nativeDefault.space.PX_16, width: 64, height: 64, alignSelf: "center" };
obj2.emoji = size;
obj2.emojiFastImage = { width: 128, height: 128 };
const PlatformUtils = fn(1382);
let num;
if (PlatformUtils.isIOS()) {
  num = 60;
}
obj2.emojiText = { fontSize: num, lineHeight: 74 };
let obj4 = { borderColor: nativeDefault.colors.REDESIGN_INPUT_CONTROL_SELECTED };
obj2.text = { marginTop: nativeDefault.space.PX_16, alignSelf: "center" };
let obj5 = { marginTop: nativeDefault.space.PX_16, alignSelf: "center" };
obj2.buttonContainer = { marginTop: nativeDefault.space.PX_24 };
const size1 = { width: 16, height: 16, tintColor: nativeDefault.colors.TEXT_DEFAULT };
obj2.icon = size1;
const size2 = { width: 16, height: 16, tintColor: nativeDefault.colors.CONTROL_PRIMARY_TEXT_DEFAULT };
obj2.primaryIcon = size2;
let closure_12 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/soundboard/native/SoundboardSoundPreviewActionSheet.tsx");

export default function SoundboardSoundPreviewActionSheet(channel) {
  channel = channel.channel;
  const sound = channel.sound;
  const analyticsSource = channel.analyticsSource;
  c6 = undefined;
  let stateFromStores3;
  const tmp = closure_12();
  let id = channel.id;
  const soundboardSoundLock = channel(analyticsSource[11]).useSoundboardSoundLock(sound, channel);
  ({ isLocked, lockedAccessibilityHint, onLockedPress } = soundboardSoundLock);
  let obj = channel(analyticsSource[11]);
  items = [stateFromStores3];
  const stateFromStores = channel(analyticsSource[12]).useStateFromStores(items, () => {
    const currentUser = stateFromStores3.getCurrentUser();
    id = undefined;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  let obj2 = channel(analyticsSource[12]);
  const items1 = [SoundboardStore];
  const stateFromStores1 = channel(analyticsSource[12]).useStateFromStores(items1, () =>
    SoundboardStore.isFavoriteSound(sound.soundId),
  );
  const obj3 = channel(analyticsSource[12]);
  const items2 = [SoundboardStore];
  const items3 = [sound];
  const stateFromStores2 = channel(analyticsSource[12]).useStateFromStores(
    items2,
    () => SoundboardStore.isPlayingSound(sound.soundId),
    items3,
  );
  let obj4 = channel(analyticsSource[12]);
  const items4 = [SoundboardStore];
  const items5 = [stateFromStores];
  stateFromStores3 = channel(analyticsSource[12]).useStateFromStores(
    items4,
    () => {
      let isUserPlayingSoundsResult = null != stateFromStores;
      if (isUserPlayingSoundsResult) {
        isUserPlayingSoundsResult = SoundboardStore.isUserPlayingSounds(tmp);
      }
      return isUserPlayingSoundsResult;
    },
    items5,
  );
  const obj5 = channel(analyticsSource[12]);
  [tmp10, c6] = id(stateFromStores.useState(false), 2);
  let tmp11 = !tmp10;
  if (!tmp10) {
    tmp11 = stateFromStores2;
  }
  if (tmp11) {
    tmp11 = stateFromStores3;
  }
  stateFromStores3 = tmp10;
  const items6 = [stateFromStores1, sound];
  const items7 = [channel, id, sound, tmp10, analyticsSource];
  const callback = obj6.useCallback(() => {
    if (stateFromStores1) {
      SoundboardActionCreators.removeFavoriteSound(sound.soundId);
      const tmpResult = SoundboardActionCreators;
    } else {
      const obj = { sound, location: null };
      const obj2 = { object: AnalyticsObjects.SOUNDBOARD_SOUND };
      obj.location = obj2;
      SoundboardUtils.trackSoundFavorited(obj);
      const tmpResult2 = SoundboardUtils;
      SoundboardActionCreators.addFavoriteSound(sound.soundId);
    }
  }, items6);
  const items8 = [sound, id, analyticsSource];
  const callback1 = obj6.useCallback(() => {
    if (!stateFromStores3) {
      _undefined(true);
      const obj = { sound, channel, location_stack: null, location_guild_id: null };
      items = [analyticsSource];
      obj.location_stack = items;
      channel = ChannelStore.getChannel(id);
      let guild_id;
      if (channel != null) {
        guild_id = channel.guild_id;
      }
      obj.location_guild_id = guild_id;
      trackSoundPreviewedDefault(obj);
      SoundboardActionCreators.playSoundLocally(id, sound);
    }
  }, items7);
  const callback2 = obj6.useCallback(() => {
    _undefined(false);
    items = [analyticsSource];
    SoundboardUtils.playSound(sound, id, items);
  }, items8);
  const items9 = [tmp.soundPresentation];
  let prop = null;
  if (tmp11) {
    prop = tmp.soundPresentationPlaying;
  }
  const obj7 = {
    style: items9,
    accessible: true,
    accessibilityLabel: sound.name,
    accessibilityValue: null,
    children: null,
  };
  items9[1] = prop;
  let tmp19;
  if (tmp11) {
    const obj8 = { text: null };
    const intl = tmp2(tmp3[17]).intl;
    obj8.text = intl.string(tmp2(tmp3[17]).t.diasud);
    tmp19 = obj8;
  }
  obj7.accessibilityValue = tmp19;
  const obj9 = { fastImageStyle: null, textEmojiStyle: null, src: null, name: null };
  const items10 = [,];
  ({ emoji: arr11[0], emojiFastImage: arr11[1] } = tmp);
  obj9.fastImageStyle = items10;
  const items11 = [,];
  ({ emoji: arr12[0], emojiText: arr12[1] } = tmp);
  obj9.textEmojiStyle = items11;
  const tmp9 = id(stateFromStores.useState(false), 2);
  obj9.src = sound(analyticsSource[19])(sound, 64);
  let str = sound.emojiName;
  if (str == null) {
    str = "";
  }
  obj9.name = str;
  const items12 = [
    closure_10(sound(analyticsSource[18]), obj9),
    closure_10(channel(analyticsSource[20]).Text, {
      style: tmp.text,
      variant: "heading-lg/semibold",
      children: sound.name,
    }),
  ];
  obj7.children = items12;
  const items13 = [closure_11(stateFromStores1, obj7), ,];
  if (stateFromStores1) {
    let StarOutlineIcon = tmp2(tmp3[23]).StarIcon;
  } else {
    StarOutlineIcon = tmp2(tmp3[24]).StarOutlineIcon;
  }
  const obj11 = { icon: closure_10(StarOutlineIcon, { style: tmp.icon }), label: null, onPress: null };
  const intl2 = tmp2(tmp3[17]).intl;
  const string = intl2.string;
  const t = tmp2(tmp3[17]).t;
  if (stateFromStores1) {
    let stringResult = string(t.eFWBML);
  } else {
    stringResult = string(t.GljgLJ);
  }
  const obj13 = { hasIcons: true, children: null };
  obj11.label = stringResult;
  obj11.onPress = callback;
  const items14 = [closure_10(channel(analyticsSource[22]).TableRow, obj11)];
  const obj14 = { label: null, icon: null, onPress: null };
  const intl3 = tmp2(tmp3[17]).intl;
  obj14.label = intl3.string(channel(analyticsSource[17]).t.SKNnqq);
  obj14.icon = closure_10(channel(analyticsSource[25]).WaveformIcon, { style: tmp.icon });
  obj14.onPress = callback1;
  items14[1] = closure_10(channel(analyticsSource[22]).TableRow, obj14);
  obj13.children = items14;
  items13[1] = closure_11(channel(analyticsSource[21]).TableRowGroup, obj13);
  const obj16 = { style: tmp.buttonContainer, children: null };
  if (isLocked) {
    let PlayIcon = tmp2(tmp3[27]).LockIcon;
  } else {
    PlayIcon = tmp2(tmp3[28]).PlayIcon;
  }
  const obj17 = { startExpanded: true, children: null };
  const obj18 = { children: null };
  const obj19 = {
    variant: "primary",
    icon: closure_10(PlayIcon, { style: tmp.primaryIcon }),
    text: null,
    disabled: null,
    accessibilityHint: null,
    onPress: null,
    onPressDisabled: null,
  };
  const intl4 = tmp2(tmp3[17]).intl;
  obj19.text = intl4.string(channel(analyticsSource[17]).t.RscU7I);
  obj19.disabled = isLocked;
  obj19.accessibilityHint = lockedAccessibilityHint;
  obj19.onPress = callback2;
  obj19.onPressDisabled = onLockedPress;
  obj16.children = closure_10(channel(analyticsSource[26]).Button, obj19);
  items13[2] = closure_10(stateFromStores1, obj16);
  obj18.children = items13;
  obj17.children = closure_11(stateFromStores1, obj18);
  return closure_10(channel(analyticsSource[16]).ActionSheet, obj17);
}
