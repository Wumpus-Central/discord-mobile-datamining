// discord_app/modules/avatar/native/components/RedesignAddAvatarModal.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import AddAvatarModalActionCreators from "../AddAvatarModalActionCreators.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserProfileSettingsStore from "../../../user_profile/UserProfileSettingsStore.tsx";

const require = globalThis.__r;

require = fn;
get_ActivityIndicator = fn(17);
({ View: closure_6, ScrollView: metroImportDefault } = get_ActivityIndicator);
const UPLOAD_MEDIUM_SIZE = fn(1071).UPLOAD_MEDIUM_SIZE;
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11 } = jsxProd);
const createStyles = fn(5242);
let obj2 = {
  container: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW },
  contentContainer: { flexGrow: 2, alignItems: "center" },
  growContainer: null,
  headerContainer: null,
  buttonContainer: null,
  title: null,
  subtitle: null,
  errorContainer: null,
};
let obj3 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
obj2.growContainer = { flexGrow: 2, minHeight: nativeDefault.space.PX_24 };
obj2.headerContainer = { display: "flex", alignItems: "center" };
obj2.buttonContainer = { width: "100%" };
let obj4 = { flexGrow: 2, minHeight: nativeDefault.space.PX_24 };
obj2.title = { marginBottom: nativeDefault.space.PX_8, textAlign: "center" };
obj2.subtitle = { textAlign: "center" };
let obj5 = { marginBottom: nativeDefault.space.PX_8, textAlign: "center" };
obj2.errorContainer = { alignSelf: "center", paddingTop: nativeDefault.space.PX_24 };
let closure_12 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/avatar/native/components/RedesignAddAvatarModal.tsx");

export default function RedesignAddAvatarModal(route) {
  const onComplete = route.route.params.onComplete;
  importDefault = undefined;
  let pendingImage;
  noop = async function _handleSelectAvatar() {
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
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
        c3 = 2;
        if (0 === dependencyMap) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            closure_1 = tmp5;
            let base64;
            closure_128_1 = undefined;
            importDefault(false);
            const obj7 = { size };
            dependencyMap = 1;
            c3 = 1;
            const obj9 = { value: tmp2(6580).openImagePicker(obj7), done: false };
            return obj9;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj10 = { value, done: true };
          return obj10;
        } else {
          base64 = value.base64;
          if (null == base64) {
            pendingImage = undefined;
            if (null != base64) {
              const obj11 = { imageUri: base64, description: null };
              const obj = tmp2(16541);
              obj11.description = tmp2(8720).generateAvatarDescription();
              pendingImage = obj.createPendingImage(obj11);
              const obj3 = tmp2(8720);
            }
            closure_128_1 = pendingImage;
            const obj12 = { avatar: closure_128_1 };
            tmp2(8715).setPendingChanges(obj12);
            const obj4 = tmp2(8715);
            let str = "set";
            if (null == closure_128_1) {
              str = "remove";
            }
            const result = tmp2(8717).announcePendingAvatarChange(str);
            closure_129_3(undefined);
            c3 = 3;
            const obj6 = tmp2(8717);
          }
          closure_129_1(true);
        }
      } catch (tmp42) {
        c3 = tmp;
        throw tmp42;
      }
    }
  };
  const tmp = closure_12();
  [tmp3, c1] = pendingImage(noop.useState(false), 2);
  const tmp4 = pendingImage(noop.useState(), 2);
  const selectedAvatar = tmp4[0];
  closure_3 = tmp6;
  const tmp2 = pendingImage(noop.useState(false), 2);
  items = [UserProfileSettingsStore];
  const stateFromStores = onComplete(selectedAvatar[10]).useStateFromStores(
    items,
    () => pendingChanges.getPendingChanges().pendingAvatar,
  );
  let obj = onComplete(selectedAvatar[10]);
  const defaultAvatar = onComplete(selectedAvatar[11]).getDefaultAvatar(selectedAvatar);
  pendingImage = undefined;
  if (null != defaultAvatar) {
    let obj3 = { imageUri: defaultAvatar.dataUri, description: null };
    const tmp9Result = tmp9(tmp8[12]);
    obj3.description = tmp9(tmp8[13]).generateAvatarDescription();
    pendingImage = tmp9Result.createPendingImage(obj3);
    const tmp9Result3 = tmp9(tmp8[13]);
  }
  if (pendingImage == null) {
    pendingImage = stateFromStores;
  }
  let source;
  if (defaultAvatar != null) {
    source = defaultAvatar.source;
  }
  if (source == null) {
    let imageUri;
    if (pendingImage != null) {
      imageUri = pendingImage.imageUri;
    }
    source = tmp9(tmp8[14]).memoizedImageSource(imageUri);
    const tmp9Result4 = tmp9(tmp8[14]);
  }
  let obj4 = { style: tmp.container, alwaysBounceVertical: false, contentContainerStyle: null, children: null };
  const items1 = [tmp.contentContainer];
  let obj2 = onComplete(selectedAvatar[11]);
  items1[1] = {
    paddingBottom: require("useSafeAreaInsets")().bottom + require("native").space.PX_16,
    paddingHorizontal: require("native").space.PX_16,
  };
  obj4.contentContainerStyle = items1;
  let obj6 = { style: tmp.headerContainer, children: null };
  let obj7 = { children: null };
  const obj8 = {
    style: tmp.title,
    accessibilityRole: "header",
    variant: "heading-xl/semibold",
    color: "mobile-text-heading-primary",
    children: null,
  };
  const intl = tmp9(tmp8[19]).intl;
  obj8.children = intl.string(onComplete(selectedAvatar[19]).t.XQRWvR);
  const items2 = [closure_10(onComplete(selectedAvatar[18]).Text, obj8)];
  let obj9 = { style: tmp.subtitle, variant: "body-sm/medium", color: "text-default", children: null };
  const intl2 = tmp9(tmp8[19]).intl;
  obj9.children = intl2.string(onComplete(selectedAvatar[19]).t.fH9TLT);
  items2[1] = closure_10(onComplete(selectedAvatar[18]).Text, obj9);
  obj7.children = items2;
  const items3 = [
    closure_11(closure_6, obj7),
    closure_10(require("TouchableUploadAvatar"), {
      avatarSource: source,
      showPendingAvatar: null != pendingImage,
      onSelectAvatar: function handleSelectAvatar() {
        const self = this;
        const apply = closure_5.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      },
    }),
  ];
  let obj11 = { style: tmp.errorContainer, children: null };
  if (tmp18Result) {
    let obj12 = { variant: "body-sm/medium", color: "text-feedback-critical", children: null };
    const intl3 = tmp9(tmp8[19]).intl;
    obj12.children = intl3.string(tmp9(tmp8[19]).t.XyLlVm);
    tmp18Result = closure_10(tmp9(tmp8[18]).Text, obj12);
  }
  obj11.children = tmp18Result;
  items3[2] = closure_10(closure_6, obj11);
  obj6.children = items3;
  const items4 = [
    closure_11(closure_6, obj6),
    closure_10(require("PresetAvatarSelect"), { onAvatarSelect: tmp4[1], selectedAvatar }),
    closure_10(closure_6, { style: tmp.growContainer }),
  ];
  const obj14 = { style: tmp.buttonContainer, children: null };
  const obj15 = { variant: "primary", size: "lg", text: null, onPress: null, disabled: null };
  const intl4 = tmp9(tmp8[19]).intl;
  obj15.text = intl4.string(onComplete(selectedAvatar[19]).t.PDTjLN);
  obj15.onPress = function onPress() {
    let fn = onComplete;
    if (null == onComplete) {
      fn = () => {};
    }
    return AddAvatarModalActionCreators.handlePressNext(pendingImage, first, fn);
  };
  obj15.disabled = null == pendingImage;
  obj14.children = closure_10(onComplete(selectedAvatar[21]).Button, obj15);
  items4[3] = closure_10(closure_6, obj14);
  obj4.children = items4;
  return closure_11(closure_7, obj4);
}
