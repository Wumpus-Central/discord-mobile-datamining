// === Module 13490: openCustomKeyboard ===

// Module 13490 (openCustomKeyboard)
import KeyboardUIStore from "KeyboardUIStore" /* 1507 */;
import PortalKeyboardUIStore from "PortalKeyboardUIStore" /* 5994 */;
import RunAfterInteractionsUtils from "RunAfterInteractionsUtils" /* 7573 */;
import ChatInputNativeCommandsDefault from "ChatInputNativeCommands" /* 13484 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/keyboard/native/openCustomKeyboard.android.tsx");

export default function openCustomKeyboard(secondaryTextFieldRef) {
  ({ channelId: require, chatInputRef: importDefault, chatInputNativeRef: dependencyMap, keyboardParams } = secondaryTextFieldRef);
  secondaryTextFieldRef = secondaryTextFieldRef.secondaryTextFieldRef;
  KeyboardUIStore.setKeyboardType(keyboardParams);
  RunAfterInteractionsUtils.runAfterInteractions(() => {
    const current = ref.current;
    current.blur();
    if (secondaryTextFieldRef != null) {
      const current2 = secondaryTextFieldRef.current;
      if (current2 != null) {
        current2.blur();
      }
    }
    PortalKeyboardUIStore.openPortalKeyboard(keyboardParams.type, closure_1_0, ref);
    ChatInputNativeCommandsDefault.openCustomKeyboard(ref2.current);
  });
};