// discord_app/modules/voice_panel/native/controls/buttons/SoundboardButtonCoachmark.tsx
import util from "../../../../../intl/index.native.tsx";
import _modDef13553 from "../../../../../../_runtime/metro/13553__.js";
import soundboard_SoundboardActionCreators from "../../../../soundboard/native/SoundboardActionCreators.tsx";
import SpeakerSpotIllustration from "../../../../../design/components/mana-assets/native/generated/SpeakerSpotIllustration.native.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";

require = fn;
function SoundboardButtonCoachmarkImage() {
  return (
    <View style={closure_7().imageContainer}>
      {jsx(SpeakerSpotIllustration.SpeakerSpotIllustration, { width: 150, resizeMode: "contain" })}
    </View>
  );
}
const View = fn(17).View;
const ContentDismissActionType = fn(5090).ContentDismissActionType;
const jsx = fn(21).jsx;
const createStyles = fn(5244);
let closure_7 = createStyles.createStyles({ imageContainer: { alignItems: "center", justifyContent: "center" } });
const size = fn(2);
let result = size.fileFinishedImporting("modules/voice_panel/native/controls/buttons/SoundboardButtonCoachmark.tsx");

export default function SoundboardButtonCoachmark(isVisible) {
  isVisible = isVisible.isVisible;
  const channel = isVisible.channel;
  const markAsDismissed = isVisible.markAsDismissed;
  let onButtonPress;
  items = [channel, markAsDismissed];
  onButtonPress = onButtonPress.useCallback(() => {
    if (null != channel) {
      const obj2 = { channel: tmp, analyticsSource: "SOUNDBOARD_BUTTON_COACHMARK" };
      const result = soundboard_SoundboardActionCreators.showSoundboardSoundPickerActionSheet(obj2);
    }
    markAsDismissed(ContentDismissActionType.TAKE_ACTION);
  }, items);
  const items1 = [isVisible, onButtonPress, markAsDismissed];
  const memo = onButtonPress.useMemo(() => {
    const obj = {
      title: null,
      description: null,
      position: "top",
      renderImgComponent: null,
      visible: null,
      onDismiss: null,
      buttonIcon: null,
      buttonLabel: null,
      buttonVariant: "primary",
      onButtonPress: null,
    };
    const intl = util.intl;
    obj.title = intl.string(util.t.UaGc2V);
    const intl2 = util.intl;
    obj.description = intl2.string(util.t.lyhz2x);
    obj.renderImgComponent = function renderImgComponent() {
      return closure_1_6(closure_1_8, {});
    };
    obj.visible = isVisible;
    obj.onDismiss = function onDismiss() {
      return markAsDismissed(constants.DISMISS);
    };
    obj.buttonIcon = _modDef13553;
    const intl3 = util.intl;
    obj.buttonLabel = intl3.string(util.t["6EJvHt"]);
    obj.onButtonPress = onButtonPress;
    return obj;
  }, items1);
  const coachmark = isVisible(markAsDismissed[9]).useCoachmark(isVisible.anchorRef, memo);
  const items2 = [isVisible, coachmark];
  const effect = onButtonPress.useEffect(() => {
    if (isVisible) {
      coachmark(true);
    }
  }, items2);
  return null;
}
