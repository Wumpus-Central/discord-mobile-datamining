// === Module 7410: useWideAuthView ===

// Module 7410 (useWideAuthView)
import MetaQuestUtils from "MetaQuestUtils" /* 1633 */;
import useIsWindowLargeDefault from "useIsWindowLarge" /* 7411 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/useWideAuthView.tsx");

export default function useWideAuthView() {
  const tmp = useIsWindowLargeDefault();
  return MetaQuestUtils.isMetaQuest() || tmp;
};