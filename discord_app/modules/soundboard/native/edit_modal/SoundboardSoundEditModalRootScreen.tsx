// discord_app/modules/soundboard/native/edit_modal/SoundboardSoundEditModalRootScreen.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import openEmojiPickerActionSheet from "../../../emoji_picker/native/openEmojiPickerActionSheet.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
get_ActivityIndicator = fn(17);
({ ScrollView: closure_6, View: metroImportDefault } = get_ActivityIndicator);
const SoundboardConstants = fn(6744);
({ MAX_LENGTH_SOUND_NAME: closure_8, MAX_SOUND_LENGTH_SECONDS: closure_9 } = SoundboardConstants);
const EmojiConstants = fn(1392);
({ EMOJI_URL_BASE_SIZE: closure_10, EmojiIntention: closure_11 } = EmojiConstants);
const jsxProd = fn(21);
({ jsx: closure_12, jsxs: map1 } = jsxProd);
const createStyles = fn(5242);
let obj2 = { container: { padding: nativeDefault.space.PX_16 }, label: null, previewButton: null, emojiPreview: null };
let obj3 = { padding: nativeDefault.space.PX_16 };
obj2.label = { marginTop: nativeDefault.space.PX_8, marginBottom: nativeDefault.space.PX_8 };
let obj4 = { marginTop: nativeDefault.space.PX_8, marginBottom: nativeDefault.space.PX_8 };
obj2.previewButton = { marginTop: nativeDefault.space.PX_24 };
let obj5 = { marginTop: nativeDefault.space.PX_24 };
obj2.emojiPreview = {
  backgroundColor: nativeDefault.colors.INPUT_BACKGROUND_DEFAULT,
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingVertical: nativeDefault.space.PX_12,
  marginBottom: nativeDefault.space.PX_16,
  borderRadius: nativeDefault.radii.lg,
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_12,
};
let closure_14 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/soundboard/native/edit_modal/SoundboardSoundEditModalRootScreen.tsx",
);

export default function SoundboardSoundEditModalRootScreen(localSource) {
  ({ guildId: require, sound } = localSource);
  localSource = localSource.localSource;
  const onSaved = localSource.onSaved;
  let defaultValue;
  noop = undefined;
  c6 = undefined;
  let first1;
  let first2;
  closure_9 = undefined;
  let first3;
  closure_11 = undefined;
  let first4;
  let first5;
  closure_14 = undefined;
  closure_15 = undefined;
  let navigation;
  closure_17 = undefined;
  closure_18 = undefined;
  closure_19 = undefined;
  const tmp = closure_14();
  let str;
  if (sound != null) {
    str = sound.name;
  }
  if (str == null) {
    str = "";
  }
  const tmp3 = defaultValue(noop.useState(str), 2);
  defaultValue = tmp3[0];
  noop = tmp3[1];
  [tmp5, c6] = defaultValue(noop.useState(null), 2);
  let num;
  if (sound != null) {
    num = sound.volume;
  }
  if (num == null) {
    num = 1;
  }
  const tmp2Result = defaultValue(noop.useState(num), 2);
  first1 = tmp2Result[0];
  let emojiId;
  if (sound != null) {
    emojiId = sound.emojiId;
  }
  let obj2 = { emojiId, emojiName: null };
  let emojiName;
  if (sound != null) {
    emojiName = sound.emojiName;
  }
  obj2.emojiName = emojiName;
  const tmp2Result5 = defaultValue(noop.useState(obj2), 2);
  first2 = tmp2Result5[0];
  closure_9 = tmp2Result5[1];
  const tmp2Result6 = defaultValue(noop.useState(false), 2);
  first3 = tmp2Result6[0];
  closure_11 = tmp2Result6[1];
  const tmp2Result7 = defaultValue(noop.useState(0), 2);
  first4 = tmp2Result7[0];
  const tmp2Result8 = defaultValue(noop.useState(null), 2);
  first5 = tmp2Result8[0];
  const tmp20 = sound(localSource[9])(first2);
  let soundId;
  let tmp4 = defaultValue(noop.useState(null), 2);
  if (sound != null) {
    soundId = sound.soundId;
  }
  const tmp21Result = sound(localSource[10])(soundId, first1);
  closure_14 = sound(tmp19[11])();
  closure_15 = obj.useRef(null);
  const tmp21 = sound(localSource[10]);
  const unmountEffect = require("useMountEffect").useUnmountEffect(() => {
    closure_0 = async function _removeLocalSource(arg0) {
      if (c8 === 2) {
        c8 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        while (true) {
          c8 = 2;
          let tmp4 = c7;
          if (0 === c7) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              let obj4 = { value, done: true };
              return obj4;
            } else {
              closure_4 = tmp;
              closure_3 = tmp4;
              closure_131_0 = closure_0;
              closure_131_1 = undefined;
              constants = undefined;
              let CacheDirPath;
              let DocumentsDirPath;
              closure_131_5 = undefined;
              closure_131_6 = undefined;
              closure_131_7 = undefined;
              closure_131_8 = undefined;
              c6 = 1;
              c7 = 2;
              c8 = 1;
              let obj5 = { value: ref.current, done: false };
              return obj5;
            }
          } else {
            if (1 === tmp4) {
              c6 = 0;
              let _decodeURI = decodeURI;
              closure_131_1 = decodeURI(closure_131_0.replace(/^file:\/\//, ""));
              let obj3 = sound(localSource[13]);
              constants = obj3.getConstants();
              CacheDirPath = constants.CacheDirPath;
              DocumentsDirPath = constants.DocumentsDirPath;
              items = ["cache", CacheDirPath];
              let items1 = [items];
              let items2 = ["documents", DocumentsDirPath];
              items1[1] = items2;
              closure_1 = items1[Symbol.iterator]();
            } else if (2 === tmp4) {
              if (arg0 === 1) {
                c8 = 3;
                throw value;
              } else if (arg0 !== 2) {
                c6 = 0;
              }
            } else if (3 === tmp4) {
              c6 = 0;
              closure_1.return();
              throw closure_1_5;
            } else {
              if (4 === tmp4) {
                c6 = 0;
                closure_1.return();
                c8 = 3;
              } else if (arg0 === 1) {
                c8 = 3;
                throw value;
              } else if (arg0 !== 2) {
                c6 = 2;
              }
              c6 = 0;
              closure_1.return();
              c8 = 3;
              let obj = { value, done: true };
              return obj;
            }
            c6 = 0;
            c8 = 3;
            let obj6 = { value, done: true };
            return obj6;
          }
        }
      }
    };
    if (null != localSource) {
      (function removeLocalSource(uri) {
        const self = this;
        const apply = closure_0.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })(localSource.uri);
    }
  });
  let obj3 = require("useMountEffect");
  navigation = require("useNavigation").useNavigation();
  closure_17 = obj.useRef(false);
  let obj4 = require("useNavigation");
  const tmp18ResultResult = sound(localSource[16])(
    onSaved(function* () {
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp7 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c7 = 2;
          if (0 === v4) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_3 = tmp4;
              dependencyMap = tmp8;
              closure_130_0 = undefined;
              let firstFieldErrorMessage;
              if (ref2.current) {
                c7 = 3;
              } else {
                ref2.current = true;
                closure_11(true);
                v4(null);
                c5 = 2;
                if (null != localSource) {
                  const obj5 = {
                    guildId,
                    name,
                    volume: first1,
                    emojiId: null,
                    emojiName: null,
                    localSource: null,
                    durationMs: null,
                    trim: null,
                  };
                  ({ emojiId: obj7.emojiId, emojiName: obj7.emojiName } = first2);
                  obj5.localSource = tmp77;
                  obj5.durationMs = first4;
                  obj5.trim = first5;
                  ref.current = emojiId(20639).createSoundboardSound(obj5);
                  v4 = 3;
                  c7 = 1;
                  const obj8 = { value: ref.current, done: false };
                  return obj8;
                } else {
                  const obj9 = {
                    guildId,
                    soundId: sound.soundId,
                    name,
                    volume: first1,
                    emojiId: null,
                    emojiName: null,
                  };
                  emojiId = first2.emojiId;
                  if (emojiId == null) {
                    emojiId = null;
                  }
                  obj9.emojiId = emojiId;
                  let emojiName = first2.emojiName;
                  if (emojiName == null) {
                    emojiName = null;
                  }
                  obj9.emojiName = emojiName;
                  v4 = 4;
                  c7 = 1;
                  const obj10 = { value: emojiId(11848).updateSound(obj9), done: false };
                  return obj10;
                }
              }
            }
          } else if (1 === tmp8) {
            c5 = 0;
            closure_131_17.current = false;
            if (closure_131_14()) {
              closure_131_11(false);
            }
            throw closure_4;
          } else if (2 === tmp8) {
            c5 = 1;
            closure_130_2 = closure_4;
            const tmp41 = new emojiName(5916)(closure_130_2);
            closure_130_0 = tmp41;
            firstFieldErrorMessage = closure_130_0.getFirstFieldErrorMessage("name");
            if (null != firstFieldErrorMessage) {
              if (closure_131_14()) {
                closure_131_6(firstFieldErrorMessage);
              }
              c5 = 0;
              closure_131_17.current = false;
              if (closure_131_14()) {
                closure_131_11(false);
              }
              c7 = 3;
              const obj12 = { value: undefined, done: true };
              return obj12;
            }
            emojiId(5952).presentError(closure_130_0.getAnyErrorMessage());
            const obj3 = emojiId(5952);
          } else {
            if (3 === tmp8) {
              if (arg0 === 1) {
                c7 = 3;
                throw value;
              }
            } else if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              closure_131_17.current = false;
              if (closure_131_14()) {
                closure_131_11(false);
              }
              c7 = 3;
              const obj = { value, done: true };
              return obj;
            }
            c5 = 0;
            closure_131_17.current = false;
            if (closure_131_14()) {
              closure_131_11(false);
            }
            if (closure_131_14()) {
              closure_131_3();
            }
          }
          c5 = 0;
          closure_131_17.current = false;
          if (closure_131_14()) {
            closure_131_11(false);
          }
          c7 = 3;
          const obj20 = { value, done: true };
          return obj20;
        } catch (tmp89) {
          closure_4 = tmp89;
          if (tmp5 === c5) {
            c7 = tmp3;
            throw tmp89;
          } else if (tmp2 === tmp91) {
            v4 = tmp2;
          } else {
            v4 = tmp;
          }
        }
      }
    }),
  );
  closure_18 = tmp18ResultResult;
  if (null != first5) {
    first4 = first5.endMs - first5.startMs;
  }
  let tmp29 = defaultValue.length >= 2;
  if (tmp29) {
    let tmp30 = null == localSource;
    if (!tmp30) {
      let tmp31 = first4 > 0;
      if (tmp31) {
        tmp31 = first4 <= 1000 * closure_9;
      }
      tmp30 = tmp31;
    }
    tmp29 = tmp30;
  }
  closure_19 = tmp29;
  items = [navigation, first3, tmp29, tmp18ResultResult];
  const layoutEffect = obj.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: first3
        ? () => first4(guildId(localSource[21]).HeaderSubmittingIndicator, {})
        : () => {
            const obj = { text: null, onPress: null, disabled: null };
            const intl = guildId(localSource[23]).intl;
            obj.text = intl.string(guildId(localSource[23]).t.bZY171);
            obj.onPress = onPress;
            obj.disabled = !closure_1_19;
            return first4(guildId(localSource[22]).HeaderActionButton, obj);
          },
    });
  }, items);
  let obj5 = { contentContainerStyle: tmp.container, keyboardShouldPersistTaps: "always", children: null };
  let tmp36 = null;
  if (null != localSource) {
    let obj6 = { source: localSource, volume: first1, onDurationChange: tmp2Result7[1], onTrimChange: tmp2Result8[1] };
    tmp36 = first4(sound(tmp19[24]), obj6);
  }
  let items1 = [tmp36, , , , , ,];
  const obj7 = {
    label: null,
    maxLength: null,
    defaultValue: null,
    onChange: null,
    errorMessage: null,
    clearable: true,
  };
  let intl = require("util").intl;
  obj7.label = intl.string(require("util").t.NpJGaM);
  obj7.maxLength = first2;
  obj7.defaultValue = defaultValue;
  obj7.onChange = function onChange(arg0) {
    closure_5(arg0);
    _undefined(null);
  };
  obj7.errorMessage = tmp5;
  items1[1] = first4(require("TextInput").TextInput, obj7);
  let obj8 = { variant: "body-sm/semibold", color: "text-subtle", style: tmp.label, children: null };
  const intl2 = require("util").intl;
  obj8.children = intl2.string(require("util").t["3BQmiC"]);
  items1[2] = first4(require("Text/Text").Text, obj8);
  let obj9 = {
    style: tmp.emojiPreview,
    onPress() {
      return openEmojiPickerActionSheet.openEmojiPickerActionSheet({
        pickerIntention: constants.SOUNDBOARD,
        guildId,
        onPressEmoji(id) {
          if (null != id.id) {
            const obj2 = { emojiId: id.id };
            closure_1_9(obj2);
          } else if (null != id.optionallyDiverseSequence) {
            const obj = { emojiName: id.optionallyDiverseSequence };
            closure_1_9(obj);
          }
        },
      });
    },
    children: null,
  };
  if (null != tmp20) {
    let obj10 = { fastImageStyle: { width: 24, height: 24 }, name: null, src: null };
    let str2 = first2.emojiName;
    if (str2 == null) {
      str2 = "";
    }
    obj10.name = str2;
    let emojiURL;
    if (null != first2.emojiId) {
      const obj11 = { id: first2.emojiId, animated: false, size: first3 };
      emojiURL = sound(tmp19[30]).getEmojiURL(obj11);
      const tmp18Result4 = sound(tmp19[30]);
    }
    obj10.src = emojiURL;
    let tmp38Result = tmp38(sound(tmp19[29]), obj10);
    const tmp18Result3 = sound(tmp19[29]);
  } else {
    tmp38Result = tmp38(require("ReactionIcon").ReactionIcon, { size: "md", color: "text-subtle" });
  }
  let items2 = [tmp38Result];
  if (null != tmp20) {
    const _HermesInternal = HermesInternal;
    let combined = ":" + tmp20 + ":";
  } else {
    const intl3 = require("util").intl;
    combined = intl3.string(require("util").t["59QgaD"]);
  }
  items2[1] = first4(require("Text/Text").Text, {
    variant: "body-md/semibold",
    color: "input-placeholder-text-default",
    children: combined,
  });
  obj9.children = items2;
  items1[3] = first5(require("Pressables").PressableHighlight, obj9);
  let obj12 = { variant: "body-sm/semibold", color: "text-subtle", style: tmp.label, children: null };
  const intl4 = require("util").intl;
  obj12.children = intl4.string(require("util").t["3CJlb1"]);
  items1[4] = first4(require("Text/Text").Text, obj12);
  const obj13 = {
    minValue: 0,
    maxValue: 1,
    value: first1,
    onChange: tmp2Result[1],
    formatValue(arg0) {
      return "" + Math.round(100 * arg0) + "%";
    },
    accessibilityLabel: null,
  };
  const intl5 = require("util").intl;
  obj13.accessibilityLabel = intl5.string(require("util").t["3CJlb1"]);
  items1[5] = first4(require("Slider").Slider, obj13);
  if (null == sound) {
    items1[6] = null;
    obj5.children = items1;
    return tmp34(tmp35, obj5);
  } else {
    const obj14 = { style: tmp.previewButton, children: null };
    const intl6 = require("util").intl;
    const t = require("util").t;
    let obj15 = {
      variant: "secondary",
      text: intl6.string(tmp21Result.isPlaying ? t.hHBkuG : t.CCRKNz),
      onPress: tmp21Result.isPlaying ? tmp21Result.stop : tmp21Result.play,
    };
    obj15 = tmp38(require("components/Button/Button").Button, obj15);
    obj14.children = obj15;
    tmp38(first1, obj14);
  }
  const tmp18Result = sound(localSource[16]);
  tmp35 = c6;
}
