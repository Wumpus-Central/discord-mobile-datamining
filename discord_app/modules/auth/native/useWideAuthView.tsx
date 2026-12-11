// === Module 7324: useWideAuthView ===

// Module 7324 (useWideAuthView)
import MetaQuestUtils from "MetaQuestUtils" /* 1631 */;
import useIsWindowLargeDefault from "useIsWindowLarge" /* 7325 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/useWideAuthView.tsx");

export default function useWideAuthView() {
  const tmp = useIsWindowLargeDefault();
  return MetaQuestUtils.isMetaQuest() || tmp;
};