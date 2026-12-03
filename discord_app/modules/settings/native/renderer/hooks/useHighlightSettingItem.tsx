// === Module 16368: useHighlightSettingItem ===

// Module 16368 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 16364 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}