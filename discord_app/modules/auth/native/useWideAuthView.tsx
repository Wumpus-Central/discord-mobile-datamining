// === Module 7227: useWideAuthView ===

// Module 7227 (useWideAuthView)
import MetaQuestUtils from "MetaQuestUtils" /* 1629 */;
import useIsWindowLargeDefault from "useIsWindowLarge" /* 7228 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/useWideAuthView.tsx");

export default function useWideAuthView() {
  const tmp = useIsWindowLargeDefault();
  return MetaQuestUtils.isMetaQuest() || tmp;
};