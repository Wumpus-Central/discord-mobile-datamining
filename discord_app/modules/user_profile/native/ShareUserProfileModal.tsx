// discord_app/modules/user_profile/native/ShareUserProfileModal.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import HapticUtils from "../../haptics/HapticUtils.native.tsx";
import haptics_HapticFeedbackTypesDefault from "../../haptics/HapticFeedbackTypes.tsx";
import ToastUtils from "../../toast/native/ToastUtils.tsx";
import LinkIcon from "../../../design/components/Icon/native/redesign/generated/LinkIcon.tsx";
import ClipboardUtils from "../../../utils/ClipboardUtils.native.tsx";
import HeaderActionButton from "../../../design/components/Navigator/native/HeaderActionButton.native.tsx";
import getUserProfileLinkDefault from "../utils/getUserProfileLink.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const MAX_DESTINATION_COUNT = fn(8914).MAX_DESTINATION_COUNT;
const UserRowModes = fn(8915).UserRowModes;
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
const createStyles = fn(5154);
let obj2 = { container: { flex: 1, display: "flex", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH } };
let closure_11 = createStyles.createStyles(obj2);
let closure_12 = [];
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/ShareUserProfileModal.tsx");

export default function ShareUserProfileModal(userId) {
  userId = userId.userId;
  let initialSelectedDestinations = userId.initialSelectedDestinations;
  if (initialSelectedDestinations === undefined) {
    initialSelectedDestinations = closure_12;
  }
  dependencyMap = undefined;
  _slicedToArray = undefined;
  let height;
  const tmp = closure_11();
  items = [userId];
  const memo = height.useMemo(() => getUserProfileLinkDefault(userId), items);
  [tmp4, c2] = height.useState(false);
  const tmp5 = _slicedToArray(height.useState(initialSelectedDestinations), 2);
  const first = tmp5[0];
  const items1 = [first, memo, userId];
  const items2 = [memo];
  const callback = height.useCallback(
    first(function* () {
      dependencyMap(true);
      yield tmp2(15462).resolveUserProfileShareDestinations(first);
      if (1 === tmp5) {
        if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          return { value, done: true };
        } else {
          closure_128_0 = value;
          const mapped = closure_128_0.map((channelId) => channelId.channelId);
          closure_128_1 = mapped.filter(tmp2(1256).isNotNullish);
          const result = tmp2(15459).closeShareUserProfileModal();
          if (1 === closure_128_1.length) {
            dependencyMap = 2;
            c3 = 1;
            return { value: memo(8938).fetchMessages({ channelId: closure_128_1[0] }), done: false };
          } else {
            memo(15462)(closure_128_0, closure_129_1);
            dependencyMap = 3;
            c3 = 1;
          }
          tmp2(15459);
        }
      } else if (2 === tmp5) {
        if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 !== 2) {
          tmp2(5712).transitionToChannel(closure_128_1[0], {
            navigationReplace: true,
            openTextInVoiceIfVoiceChannel: true,
          });
          tmp2(5712);
        }
      } else if (arg0 === 1) {
        c3 = 3;
        throw value;
      } else if (arg0 === 2) {
        c3 = 3;
        return { value, done: true };
      } else {
        const failedDestinations = value.failedDestinations;
        if (failedDestinations.length > 0) {
          (function showShareUserProfileFailedAlert(userId, count) {
            const initialSelectedDestinations = count;
            const lazyResult = React.lazy(() => userId(paths[10])(paths[9], paths.paths));
            const obj2 = { title: null, content: null, failedDestinations: null, onRetry: null };
            const intl = userId(1112).intl;
            obj2.title = intl.string(userId(1112).t.dA1gbw);
            const intl2 = userId(1112).intl;
            obj2.content = intl2.formatToPlainString(userId(1112).t.thm88D, { count: count.length });
            obj2.failedDestinations = count;
            obj2.onRetry = function onRetry() {
              return closure_2_0(15459).openShareUserProfileModal({ userId, initialSelectedDestinations });
            };
            userId(5594).openAlert("share-user-profile-failed-alert-modal", closure_9(lazyResult, obj2));
          })(closure_129_0, failedDestinations);
        } else {
          const obj11 = { text: null, icon: null };
          let intl = tmp2(1112).intl;
          obj11.text = intl.string(tmp2(1112).t.kwmYkt);
          obj11.icon = memo(8972);
          memo(5861).open("SHARE_USER_PROFILE_SUCCESS", obj11);
          memo(5861);
        }
        c3 = 3;
      }
      return value;
    }),
    items1,
  );
  _slicedToArray = height.useCallback(() => {
    const result = HapticUtils.triggerHapticFeedback(haptics_HapticFeedbackTypesDefault.IMPACT_LIGHT);
    ClipboardUtils.copy(memo);
    ToastUtils.presentLinkCopied();
  }, items2);
  height = memo(1498)({ ignoreKeyboard: true }).height;
  const items3 = [height];
  let obj = {
    style: height.useMemo(() => {
      height = "100%";
      return { height };
    }, items3),
    children: null,
  };
  let obj2 = { title: null, subtitleColor: "text-feedback-warning", subtitle: null, headerRight: null, onClose: null };
  const tmp3 = _slicedToArray(height.useState(false), 2);
  let intl = userId(1112).intl;
  obj2.title = intl.string(userId(1112).t["sFN1/M"]);
  let formatToPlainStringResult;
  if (first.length >= MAX_DESTINATION_COUNT) {
    let intl2 = tmp15(1112).intl;
    const obj3 = { count: MAX_DESTINATION_COUNT };
    formatToPlainStringResult = intl2.formatToPlainString(tmp15(1112).t["3Fbkir"], obj3);
  }
  obj2.subtitle = formatToPlainStringResult;
  obj2.headerRight = function headerRight(arg0) {
    const obj = {};
    const merged = Object.assign(arg0);
    obj.onPress = onPress;
    const intl = util.intl;
    obj.accessibilityLabel = intl.string(util.t.WqhZss);
    obj.IconComponent = LinkIcon.LinkIcon;
    return React6(HeaderActionButton.HeaderActionButton, obj);
  };
  obj2.onClose = userId(15459).closeShareUserProfileModal;
  const items4 = [closure_9(memo(8975), obj2)];
  const obj4 = { style: tmp.container, children: null };
  const items5 = [
    closure_9(memo(10392), { absolute: true }),
    closure_9(memo(13599), {
      disableGradient: true,
      disableStickySections: true,
      initialSelectedDestinations,
      insetEnd: 0,
      onSelectedDestinationChange: tmp5[1],
      rowMode: UserRowModes.TOGGLE,
      disableSelection: first.length >= MAX_DESTINATION_COUNT,
    }),
  ];
  const obj6 = {
    disabled: tmp4,
    floatingBackgroundColor: tmp.container.backgroundColor,
    isVisible: first.length > 0,
    loading: tmp4,
    onPress: null,
    text: null,
  };
  let tmp17;
  if (!tmp4) {
    tmp17 = callback;
  }
  obj6.onPress = tmp17;
  if (1 === first.length) {
    const intl4 = tmp15(1112).intl;
    let stringResult = intl4.string(tmp15(1112).t.TXNS7S);
  } else {
    const intl3 = tmp15(1112).intl;
    const obj7 = { count: length };
    stringResult = intl3.formatToPlainString(tmp15(1112).t.jWtYUm, obj7);
  }
  obj6.text = stringResult;
  items5[2] = closure_9(userId(13609).ModalFloatingAction, obj6);
  obj4.children = items5;
  items4[1] = closure_10(View, obj4);
  obj.children = items4;
  return closure_10(View, obj);
}
