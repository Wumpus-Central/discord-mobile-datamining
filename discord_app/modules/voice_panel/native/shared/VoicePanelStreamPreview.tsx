// discord_app/modules/voice_panel/native/shared/VoicePanelStreamPreview.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import StreamKeyUtils from "../../../go_live/utils/StreamKeyUtils.tsx";
import useFetchStreamPreviewDefault from "../../../go_live/useFetchStreamPreview.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ApplicationStreamingStore from "../../../../stores/ApplicationStreamingStore.tsx";
import AuthenticationStore from "../../../../stores/AuthenticationStore.tsx";
import module_1661_mod from "../../../../../_runtime/metro/01661__.js";

const require = globalThis.__r;

require = fn;
get_ActivityIndicator = fn(17);
({ StyleSheet: hasOwnProperty, View: closure_6, Pressable } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
let module_1661 = module_1661_mod;
let closure_11 = module_1661.createAnimatedComponent(Pressable);
let module_1661 = module_1661_mod;
let closure_12 = module_1661.createAnimatedComponent(fn(5860).Button);
let closure_13 = { duration: 200 };
const createStyles = fn(5315);
let obj = { roundedCard: null, streamPreviewImage: null, ownStreamTextContainer: null, ownStreamText: null };
let size = {
  position: "absolute",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  height: "100%",
  backgroundColor: nativeDefault.colors.VOICE_VIDEO_VIDEO_TILE_BACKGROUND,
};
obj.roundedCard = size;
obj.streamPreviewImage = { position: "absolute", width: "100%", height: "100%", opacity: 0.5 };
obj.ownStreamTextContainer = {
  backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM,
  borderRadius: nativeDefault.radii.sm,
  marginHorizontal: nativeDefault.space.PX_16,
};
let obj2 = {
  backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM,
  borderRadius: nativeDefault.radii.sm,
  marginHorizontal: nativeDefault.space.PX_16,
};
obj.ownStreamText = {
  textAlign: "center",
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingVertical: nativeDefault.space.PX_16,
};
let closure_14 = createStyles.createStyles(obj);
let closure_15 = {
  code: "(function VoicePanelStreamPreviewTsx1(){let[mode,withTiming,OPACITY_TIMING]=this.__closure;if(mode==null){return{opacity:1};}return{opacity:withTiming(mode.get()==='pip'?0:1,OPACITY_TIMING)};})",
};
size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/shared/VoicePanelStreamPreview.tsx");

export function VoicePanelStreamPreview(stream) {
  stream = stream.stream;
  _require = stream;
  ({ disabled, illustrated } = stream);
  if (illustrated === undefined) {
    illustrated = false;
  }
  ({ onPress, layout } = stream);
  importDefault = undefined;
  dependencyMap = undefined;
  const tmp = closure_14();
  let guildId;
  if (stream != null) {
    guildId = stream.guildId;
  }
  let channelId;
  if (stream != null) {
    channelId = stream.channelId;
  }
  let ownerId;
  if (stream != null) {
    ownerId = stream.ownerId;
  }
  const tmp4Result = useFetchStreamPreviewDefault(guildId, channelId, ownerId);
  const previewUrl = tmp4Result.previewUrl;
  [, dependencyMap] = noop.useState(null);
  items = [previewUrl];
  const callback = noop.useCallback(() => {
    let tmp2 = c1;
    if (c1 == null) {
      tmp2 = null;
    }
    return _undefined3(tmp2);
  }, items);
  const items1 = [ApplicationStreamingStore, AuthenticationStore];
  const items2 = [stream];
  const stateFromStores = require("initialize").useStateFromStores(
    items1,
    () => {
      let tmp2 = null != _undefined;
      if (tmp2) {
        tmp2 = _undefined.ownerId === AuthenticationStore.getId();
      }
      if (tmp2) {
        tmp2 =
          null ==
          ApplicationStreamingStore.getStreamerActiveStreamMetadataForStream(
            StreamKeyUtils.encodeStreamKey(_undefined),
          );
      }
      return tmp2;
    },
    items2,
  );
  let obj2 = require("initialize");
  const items3 = [closure_15, stream.mode, require("timing/timing").withTiming, closure_13];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp14, tmp15, tmp16, tmp17] = items3;
  class VoicePanelStreamPreviewTsx1 {
    constructor() {
      obj = closure_0;
      if (null == closure_0) {
        obj1 = { opacity: 1 };
      } else {
        tmp = closure_1;
        num = 1;
        str = "pip";
        if ("pip" === obj.get()) {
          num = 0;
        }
        obj1 = { opacity: null };
        tmp2 = closure_2;
        obj1.opacity = tmp(num, closure_2);
      }
      return obj1;
    }
  }
  const items4 = [tmp15, tmp16, tmp17];
  VoicePanelStreamPreviewTsx1.__closure = items4;
  VoicePanelStreamPreviewTsx1.__workletHash = 4349610028794;
  VoicePanelStreamPreviewTsx1.__initData = tmp14;
  const obj4 = { layout, onPress, style: tmp.roundedCard, disabled: null, accessible: false, children: null };
  let tmp21 = disabled;
  const animatedStyle = require("../../../../../_runtime/metro/01661__.js").useAnimatedStyle(
    VoicePanelStreamPreviewTsx1,
  );
  if (!disabled) {
    tmp21 = stateFromStores;
  }
  obj4.disabled = tmp21;
  let tmp22 = null;
  if (illustrated) {
    if (null == previewUrl) {
      tmp22 = null;
      if (!tmp4Result.isLoading) {
        tmp22 = null;
        if (!stateFromStores) {
          const obj5 = {
            style: closure_5.absoluteFill,
            children: closure_9(tmp12(14695).ExperimentalJoinStreamAbstractUI, {
              width: "100%",
              height: "100%",
              resizeMode: "cover",
            }),
          };
          tmp22 = closure_9(closure_6, obj5);
        }
      }
    } else {
      tmp22 = null;
    }
  }
  const items5 = [tmp22, ,];
  let tmp26 = null;
  if (null != previewUrl) {
    if (!illustrated) {
      const obj6 = { layout, style: tmp.streamPreviewImage, children: null };
      const obj7 = { source: null, style: null, resizeMode: "cover", onError: null };
      const obj8 = { uri: previewUrl };
      obj7.source = obj8;
      obj7.style = closure_5.absoluteFill;
      obj7.onError = callback;
      obj6.children = closure_9(tmp2(6042), obj7);
      tmp26 = closure_9(tmp2(1661).View, obj6);
    } else {
      tmp26 = null;
    }
  }
  items5[1] = tmp26;
  const obj9 = { layout, children: null };
  const obj10 = { style: animatedStyle, children: null };
  if (stateFromStores) {
    const obj11 = { style: tmp.ownStreamTextContainer, children: null };
    const obj12 = {
      variant: "body-sm/semibold",
      color: "text-overlay-light",
      style: tmp.ownStreamText,
      children: null,
    };
    const intl2 = tmp12(1114).intl;
    obj12.children = intl2.string(tmp12(1114).t["ro/HN8"]);
    obj11.children = closure_9(tmp12(5846).Text, obj12);
    let tmp29Result = closure_9(closure_6, obj11);
  } else {
    const obj13 = { layout, disabled, text: null, size: "sm", variant: "primary-overlay", onPress: null };
    const intl = tmp12(1114).intl;
    obj13.text = intl.string(tmp12(1114).t["7Xq/nV"]);
    obj13.onPress = onPress;
    tmp29Result = closure_9(closure_12, obj13);
  }
  obj10.children = tmp29Result;
  obj9.children = closure_9(module_1661.View, obj10);
  items5[2] = closure_9(module_1661.View, obj9);
  obj4.children = items5;
  return closure_10(closure_11, obj4);
}
