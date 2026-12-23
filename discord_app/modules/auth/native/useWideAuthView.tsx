// === Module 7490: useWideAuthView ===

// Module 7490 (useWideAuthView)
import MetaQuestUtils from "MetaQuestUtils" /* 1634 */;
import useIsWindowLargeDefault from "useIsWindowLarge" /* 7491 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/useWideAuthView.tsx");

export default function useWideAuthView() {
  const tmp = useIsWindowLargeDefault();
  return MetaQuestUtils.isMetaQuest() || tmp;
};