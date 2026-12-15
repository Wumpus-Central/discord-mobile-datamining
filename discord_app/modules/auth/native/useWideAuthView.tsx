// === Module 7389: useWideAuthView ===

// Module 7389 (useWideAuthView)
import MetaQuestUtils from "MetaQuestUtils" /* 1631 */;
import useIsWindowLargeDefault from "useIsWindowLarge" /* 7390 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/useWideAuthView.tsx");

export default function useWideAuthView() {
  const tmp = useIsWindowLargeDefault();
  return MetaQuestUtils.isMetaQuest() || tmp;
};