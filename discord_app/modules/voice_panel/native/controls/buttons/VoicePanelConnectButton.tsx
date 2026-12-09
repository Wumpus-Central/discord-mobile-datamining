// discord_app/modules/voice_panel/native/controls/buttons/VoicePanelConnectButton.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import Text_Text from "../../../../../design/components/Text/native/Text.tsx";
import _slicedToArray from "../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../../../stores/ChannelStore.tsx";
import RTCConnectionStore from "../../../../../stores/RTCConnectionStore.tsx";

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const createStyles = fn(5204);
let obj2 = {
  connectButton: {
    backgroundColor: nativeDefault.unsafe_rawColors.GREEN_360,
    paddingLeft: nativeDefault.space.PX_8,
    paddingRight: nativeDefault.space.PX_8,
  },
  connectText: { textAlign: "center" },
};
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/controls/buttons/VoicePanelConnectButton.tsx");

export default function ConnectButton(props) {
  let channelId;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  const tmp = closure_8();
  _require = tmp;
  channelId = noop.useContext(channelId(11620)).channelId;
  items = [ChannelStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  const obj2 = require("initialize");
  const isHeldElsewhere = require("CallTransferDockedCall").useIsHeldElsewhere(channelId);
  const obj4 = require("CallTransferDockedCall");
  [tmp7, c2] = noop.useState(false);
  require("initialize");
  const items1 = [RTCConnectionStore];
  if (!isHeldElsewhere) {
    if (tmp7) {
      _slicedToArray = stringResult;
      const tmp2Result = tmp2(18720);
      const element = {
        onPress: tmp2(18720)(
          channelId,
          noop.useCallback(() => _undefined(true), []),
        ),
        props: props.props,
        accessibilityLabel: stringResult,
        style: tmp.connectButton,
        children: null,
      };
      const items2 = [stringResult, tmp.connectText];
      const tmp2ResultResult = tmp2(18720)(
        channelId,
        noop.useCallback(() => _undefined(true), []),
      );
      element.children = noop.useMemo(
        () =>
          jsx(Text_Text.Text, {
            variant: "body-sm/semibold",
            color: "text-overlay-light",
            style: connectText.connectText,
            children,
          }),
        items2,
      );
      return jsx(tmp2(20097), {
        onPress: tmp2(18720)(
          channelId,
          noop.useCallback(() => _undefined(true), []),
        ),
        props: props.props,
        accessibilityLabel: stringResult,
        style: tmp.connectButton,
        children: null,
      });
    }
    const intl = tmp4(1113).intl;
    let isGuildStageVoiceResult;
    if (stateFromStores != null) {
      isGuildStageVoiceResult = stateFromStores.isGuildStageVoice();
    }
    const t = tmp4(1113).t;
    stringResult = intl.string(isGuildStageVoiceResult ? t["7vb2cc"] : t["96ANUN"]);
  }
  const intl2 = tmp4(1113).intl;
  stringResult = intl2.string(tmp2(3529)["4nIedb"]);
  const tmp6 = _slicedToArray(noop.useState(false), 2);
}
