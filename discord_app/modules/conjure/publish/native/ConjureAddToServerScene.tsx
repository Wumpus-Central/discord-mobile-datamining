// discord_app/modules/conjure/publish/native/ConjureAddToServerScene.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import native from "../../../../design/void/native.tsx";
import ConjureChatHeader from "../../builder/native/ConjureChatHeader.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";

require = fn;
function AndroidReviewScrollView(isAtDescriptionEnd) {
  isAtDescriptionEnd = isAtDescriptionEnd.isAtDescriptionEnd;
  importDefault = undefined;
  let ref;
  noop = undefined;
  function revealInput() {
    const current = ref.current;
    let State = isAtDescriptionEnd(ref[8]).RNTextInput.State;
    const result = State.currentlyFocusedInput();
    closure_1 = result;
    let tmp2 = 0 !== closure_1;
    if (tmp2) {
      tmp2 = null != current;
    }
    if (tmp2) {
      tmp2 = null != result;
    }
    if (tmp2) {
      const nativeScrollRef = current.getNativeScrollRef();
      if (nativeScrollRef != null) {
        nativeScrollRef.measureInWindow((arg0, arg1, arg2, arg3) => {
          closure_0 = arg1;
          closure_1 = arg3;
          closure_1.measureInWindow((arg0, arg1, arg2, arg3) => {
            const State = native.RNTextInput.State;
            if (State.currentlyFocusedInput() === result) {
              if (arg3 <= closure_1) {
                const sum = arg1 + arg3;
                const diff = sum + nativeDefault.space.PX_16 - (closure_0 + closure_1);
                if (diff > 0) {
                  const obj2 = { y: ref.current + diff, animated: false };
                  current.scrollTo(obj2);
                } else {
                  if (tmp8) {
                    const obj = { y: ref.current + arg1 - closure_0, animated: false };
                    current.scrollTo(obj);
                  }
                  tmp8 = arg1 < closure_0 && arg3 < closure_1;
                }
              }
            }
          });
        });
      }
    }
  }
  const merged = Object.assign(isAtDescriptionEnd, Object.assign({ isAtDescriptionEnd: 0 }));
  let tmp2 = require("useSystemKeyboardHeight")();
  importDefault = tmp2;
  ref = noop.useRef(null);
  noop = noop.useRef(0);
  let obj = {};
  const merged1 = Object.assign(merged);
  obj.ref = ref;
  obj.style = closure_11(tmp2).scroll;
  obj.removeClippedSubviews = false;
  obj.onLayout = revealInput;
  obj.onFocus = revealInput;
  obj.onContentSizeChange = revealInput;
  obj.scrollEventThrottle = 16;
  obj.onScroll = function onScroll(nativeEvent) {
    closure_3.current = nativeEvent.nativeEvent.contentOffset.y;
  };
  return closure_8(closure_5, obj);
}
function AddToServerPage(project) {
  let navigation;
  let review;
  let top;
  let ref1;
  ({ publish, entryPoint } = project);
  navigation = navigation(top[9]).useNavigation();
  const obj = navigation(top[9]);
  const isFocused = navigation(top[13]).useIsFocused();
  const tmp6 = review(top[14])(project.project, publish, entryPoint, {
    open: isFocused,
    close() {
      return navigation.goBack();
    },
  });
  review = tmp6.review;
  ({ saveError, disabled, handlePublish, onConjureIcon, onConjureCover } = tmp6);
  const obj2 = navigation(top[13]);
  const obj3 = {
    open: isFocused,
    close() {
      return navigation.goBack();
    },
  };
  navigation(top[15]).useNavigatorBackPressHandler(() => review.saving);
  items = [navigation, review.saving];
  const layoutEffect = ref1.useLayoutEffect(() => {
    navigation.setOptions({ gestureEnabled: !review.saving });
  }, items);
  const rect = review(top[16])();
  top = rect.top;
  ref1 = ref1.useRef(null);
  ref = ref1.useRef(0);
  const tmp10 = review(top[17])();
  const height = tmp10.height;
  let num = 0;
  ({ ref, onLayout } = tmp10);
  if (undefined !== height) {
    num = height;
  }
  const tmp11Result = closure_10(top, rect.bottom, num);
  const obj4 = navigation(top[15]);
  const token = navigation(top[18]).useToken(tmp5(tmp2[5]).colors.BACKGROUND_BASE_LOWEST);
  const tmp15 = closure_8(review(top[19]), {
    review,
    onConjureIcon,
    onConjureCover,
    onDescriptionSelectionChange(current) {
      closure_4.current = current;
    },
  });
  const obj6 = { style: tmp11Result.page, children: null };
  const obj7 = { style: tmp11Result.header, children: null };
  const obj8 = { style: tmp11Result.back, children: null };
  const obj9 = { variant: "tertiary", size: "md", icon: null, accessibilityLabel: null, disabled: null, onPress: null };
  const obj5 = {
    review,
    onConjureIcon,
    onConjureCover,
    onDescriptionSelectionChange(current) {
      closure_4.current = current;
    },
  };
  const tmpResult = navigation(top[18]);
  obj9.icon = closure_8(navigation(top[21]).ArrowLargeLeftIcon, {
    size: "md",
    color: review(top[5]).colors.INTERACTIVE_ICON_DEFAULT,
  });
  const intl = tmp(tmp2[22]).intl;
  obj9.accessibilityLabel = intl.string(navigation(top[22]).t["13/7kX"]);
  obj9.disabled = review.saving;
  obj9.onPress = function onPress() {
    return navigation.goBack();
  };
  obj8.children = closure_8(navigation(top[20]).IconButton, obj9);
  const items1 = [closure_8(closure_6, obj8)];
  const obj11 = { variant: "body-md/medium", color: "text-strong", accessibilityRole: "header", children: null };
  const intl2 = tmp(tmp2[22]).intl;
  obj11.children = intl2.string(review(top[24]).bf78Om);
  items1[1] = closure_8(navigation(top[23]).Text, obj11);
  obj7.children = items1;
  const items2 = [closure_9(closure_6, obj7), ,];
  const obj10 = { size: "md", color: review(top[5]).colors.INTERACTIVE_ICON_DEFAULT };
  if (tmpResult2.isIOS()) {
    const obj12 = {
      ref: ref1,
      contentContainerStyle: tmp11Result.content,
      onContentSizeChange: null,
      keyboardShouldPersistTaps: "handled",
      bottomOffset: null,
      children: null,
    };
    let keepGrowingInputVisible;
    if (isFocused) {
      keepGrowingInputVisible = function keepGrowingInputVisible() {
        const metricsResult = ref.metrics();
        navigation = metricsResult;
        const State = navigation(top[8]).RNTextInput.State;
        let result = State.currentlyFocusedInput();
        review = result;
        if (tmp2) {
          result.measureInWindow((arg0, arg1, arg2, arg3) => {
            const diff = metricsResult.screenY - top;
            const diff1 = diff - ConjureChatHeader.CONJURE_EDITOR_HEADER_HEIGHT;
            if (arg3 <= diff1 - nativeDefault.space.PX_16) {
              const sum = arg1 + arg3;
              if (sum + nativeDefault.space.PX_16 > metricsResult.screenY) {
                const sum1 = top + ConjureChatHeader.CONJURE_EDITOR_HEADER_HEIGHT;
                const current = ref1.current;
                if (current != null) {
                  result = current.scrollResponderScrollNativeHandleToKeyboard(result, tmp13, true);
                }
              }
            }
          });
        }
      };
    }
    obj12.onContentSizeChange = keepGrowingInputVisible;
    obj12.bottomOffset = tmp5(tmp2[5]).space.PX_16;
    obj12.children = tmp15;
    let tmp14Result = closure_8(tmp(tmp2[26]).KeyboardAwareScrollView, obj12);
  } else {
    const obj13 = {
      isAtDescriptionEnd() {
        return ref.current >= review.identity.description.length;
      },
      contentContainerStyle: tmp11Result.content,
      keyboardShouldPersistTaps: "handled",
      children: tmp15,
    };
    tmp14Result = closure_8(AndroidReviewScrollView, obj13);
  }
  items2[1] = tmp14Result;
  const obj14 = { style: tmp11Result.footer, pointerEvents: "box-none", children: null };
  const obj15 = { style: tmp11Result.fade, colors: null, pointerEvents: "none" };
  tmpResult2 = navigation(top[25]);
  const tmp5Result = review(top[27]);
  const obj18 = review(top[28])(token);
  const items3 = [review(top[28])(token).alpha(0).hex(), token];
  obj15.colors = items3;
  const items4 = [closure_8(tmp5Result, obj15)];
  const obj16 = { ref, onLayout, style: tmp11Result.actions, children: null };
  let tmp14Result2 = null;
  if (null != saveError) {
    const obj17 = {
      variant: "body-sm/normal",
      color: "text-feedback-critical",
      accessibilityRole: "alert",
      children: saveError,
    };
    tmp14Result2 = closure_8(tmp(tmp2[23]).Text, obj17);
  }
  const items5 = [tmp14Result2];
  const obj19 = { variant: "primary", size: "lg", text: null, disabled: null, onPress: null };
  const intl3 = tmp(tmp2[22]).intl;
  obj19.text = intl3.string(review(top[24]).eayJhs);
  if (!disabled) {
    disabled = review.saving;
  }
  obj19.disabled = disabled;
  obj19.onPress = handlePublish;
  items5[1] = closure_8(navigation(top[29]).Button, obj19);
  obj16.children = items5;
  items4[1] = closure_9(closure_6, obj16);
  obj14.children = items4;
  items2[2] = closure_9(closure_6, obj14);
  obj6.children = items2;
  return closure_9(closure_6, obj6);
}
get_ActivityIndicator = fn(17);
({ Keyboard: closure_4, ScrollView: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
let createStyles = fn(5299);
let closure_10 = createStyles.createStyles((paddingTop, arg1, arg2) => {
  const obj = {
    page: { flex: 1, paddingTop, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST },
    header: null,
    back: null,
    content: null,
    footer: null,
    fade: null,
    actions: null,
  };
  const obj2 = { flex: 1, paddingTop, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
  obj.header = {
    minHeight: ConjureChatHeader.CONJURE_EDITOR_HEADER_HEIGHT,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: nativeDefault.space.PX_48 + nativeDefault.space.PX_8,
  };
  const obj3 = {
    minHeight: ConjureChatHeader.CONJURE_EDITOR_HEADER_HEIGHT,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: nativeDefault.space.PX_48 + nativeDefault.space.PX_8,
  };
  obj.back = { position: "absolute", start: nativeDefault.space.PX_8 };
  const obj4 = { position: "absolute", start: nativeDefault.space.PX_8 };
  obj.content = {
    paddingTop: nativeDefault.space.PX_16,
    paddingHorizontal: nativeDefault.space.PX_24,
    paddingBottom: arg2 + nativeDefault.space.PX_24,
    gap: nativeDefault.space.PX_32,
  };
  obj.footer = { position: "absolute", bottom: 0, left: 0, right: 0 };
  const obj5 = {
    paddingTop: nativeDefault.space.PX_16,
    paddingHorizontal: nativeDefault.space.PX_24,
    paddingBottom: arg2 + nativeDefault.space.PX_24,
    gap: nativeDefault.space.PX_32,
  };
  obj.fade = { height: nativeDefault.space.PX_32 };
  const obj6 = { height: nativeDefault.space.PX_32 };
  obj.actions = {
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingTop: nativeDefault.space.PX_8,
    paddingBottom: Math.max(arg1, nativeDefault.space.PX_16),
    gap: nativeDefault.space.PX_12,
  };
  return obj;
});
createStyles = fn(5299);
let closure_11 = createStyles.createStyles((marginBottom) => {
  const obj = { scroll: { marginBottom } };
  return obj;
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/publish/native/ConjureAddToServerScene.tsx");

export default function ConjureAddToServerScene(projectId) {
  projectId = projectId.projectId;
  ({ guildId, entryPoint } = projectId);
  const navigation = projectId(1508).useNavigation();
  const obj = projectId(1508);
  items = [ConjureProjectStore];
  const items1 = [projectId];
  const stateFromStores = projectId(504).useStateFromStores(
    items,
    () => ConjureProjectStore.getProject(projectId),
    items1,
  );
  const obj3 = { guildId, platform: null };
  const obj2 = projectId(504);
  obj3.platform = projectId(19385).CONJURE_NATIVE_PUBLISH_PLATFORM;
  const tmp3Result = navigation(10955)(projectId, obj3);
  dependencyMap = tmp5;
  const items2 = [navigation, null == stateFromStores || null == tmp3Result];
  const effect = noop.useEffect(() => {
    let isFocusedResult = closure_2;
    if (closure_2) {
      isFocusedResult = navigation.isFocused();
    }
    if (isFocusedResult) {
      navigation.goBack();
    }
  }, items2);
  let tmp7 = null;
  if (null != stateFromStores) {
    tmp7 = null;
    if (null != tmp3Result) {
      const obj4 = { project: stateFromStores, publish: tmp3Result, entryPoint };
      tmp7 = closure_8(AddToServerPage, obj4);
    }
  }
  return tmp7;
}
