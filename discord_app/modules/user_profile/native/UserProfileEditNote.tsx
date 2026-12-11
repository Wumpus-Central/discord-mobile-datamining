// discord_app/modules/user_profile/native/UserProfileEditNote.tsx
import NavigatorHeader from "../../../design/components/Navigator/native/NavigatorHeader.native.tsx";
import NoteActionCreatorsDefault from "../../../actions/NoteActionCreators.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
let closure_11 = async function _updateNoteOrToast(arg0) {
  closure_2 = tmp3;
  await NoteActionCreatorsDefault.updateNote(closure_0, closure_1);
  if (1 === tmp7) {
    c4 = 0;
    const result = closure_130_0(closure_130_2[16]).presentUserNoteSaveFailed();
    c5 = 3;
    closure_130_0(closure_130_2[16]);
  } else if (arg0 === 1) {
    c5 = 3;
    throw value;
  } else if (arg0 !== 2) {
    c4 = 0;
  }
  return value;
};
const ScrollView = fn(17).ScrollView;
const NOTE_MAX_LENGTH = fn(1071).NOTE_MAX_LENGTH;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5238);
let closure_10 = createStyles.createStyles({
  contentContainer: { paddingVertical: 24, paddingHorizontal: 16, gap: 8 },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileEditNote.tsx");

export default function UserProfileEditNote(userId) {
  userId = userId.userId;
  const onSave = userId.onSave;
  const onClose = userId.onClose;
  let flag = userId.shouldFocusInput;
  if (flag === undefined) {
    flag = false;
  }
  value = undefined;
  maxLength = undefined;
  let callback;
  let ref;
  const tmp = closure_10();
  const navigation = userId(onClose[7]).useNavigation();
  const tmp5 = onSave(onClose[8])(userId);
  const note = tmp5.note;
  let str = note;
  if (note == null) {
    str = "";
  }
  const tmp6 = navigation(note.useState(str), 2);
  value = tmp6[0];
  maxLength = tmp8;
  items = [userId, value, onSave];
  callback = obj2.useCallback(() => {
    !(function updateNoteOrToast() {
      const self = this;
      const apply = closure_1_11.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    })(userId, first);
    if (onSave != null) {
      onSave();
    }
  }, items);
  ref = obj2.useRef(null);
  const items1 = [flag];
  const effect = obj2.useEffect(() => {
    if (flag) {
      const current = ref.current;
      if (current != null) {
        current.focus();
      }
    }
  }, items1);
  const items2 = [navigation, note, value, onClose, callback];
  const layoutEffect = obj2.useLayoutEffect(() => {
    let obj = {
      headerLeft: NavigatorHeader.getHeaderConditionalBackButton(
        () =>
          new Promise((arg0) => {
            closure_0 = arg0;
            let str = closure_5;
            if (closure_5 == null) {
              str = "";
            }
            closure_1_1(14793)({
              hasUnsavedChanges: str !== closure_6,
              onReset() {
                let str = closure_1_5;
                if (closure_1_5 == null) {
                  str = "";
                }
                return closure_1_7(str);
              },
              onContinue() {
                closure_0(true);
                if (dependencyMap != null) {
                  dependencyMap();
                }
              },
              onSave,
            });
          }),
      ),
      headerRight() {
        const obj = { text: null, disabled: null, onPress: null };
        const intl = userId(onClose[12]).intl;
        obj.text = intl.string(userId(onClose[12]).t["R3BPH+"]);
        let str = note;
        if (note == null) {
          str = "";
        }
        obj.disabled = str === closure_1_6;
        obj.onPress = function onPress() {
          closure_1_8();
          if (closure_1_2 != null) {
            closure_1_2();
          }
        };
        return callback(userId(onClose[11]).HeaderActionButton, obj);
      },
    };
    navigation.setOptions(obj);
  }, items2);
  const obj3 = { contentContainerStyle: tmp.contentContainer, keyboardShouldPersistTaps: "always", children: null };
  const obj4 = { variant: "body-sm/semibold", children: null };
  let intl = tmp2(tmp3[12]).intl;
  obj4.children = intl.string(userId(onClose[12]).t["mQKv+v"]);
  const items3 = [callback(userId(onClose[13]).Text, obj4)];
  const obj5 = {
    ref,
    value,
    onChange: tmp6[1],
    maxLength,
    autoCorrect: false,
    autoCapitalize: "none",
    placeholder: null,
    accessibilityLabel: null,
  };
  const intl2 = tmp2(tmp3[12]).intl;
  const string = intl2.string;
  const t = tmp2(tmp3[12]).t;
  if (tmp5.loading) {
    let stringResult = string(t["WLKx/9"]);
  } else {
    stringResult = string(t.tRZR6T);
  }
  obj5.placeholder = stringResult;
  const intl3 = tmp2(tmp3[12]).intl;
  obj5.accessibilityLabel = intl3.string(userId(onClose[12]).t["mQKv+v"]);
  items3[1] = callback(userId(onClose[14]).TextArea, obj5);
  obj3.children = items3;
  return ref(value, obj3);
}
