// === Module 7395: useWideAuthView ===

// Module 7395 (useWideAuthView)
import MetaQuestUtils from "MetaQuestUtils" /* 1632 */;
import useIsWindowLargeDefault from "useIsWindowLarge" /* 7396 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/useWideAuthView.tsx");

export default function useWideAuthView() {
  const tmp = useIsWindowLargeDefault();
  return MetaQuestUtils.isMetaQuest() || tmp;
};