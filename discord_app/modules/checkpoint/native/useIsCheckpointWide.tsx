// === Module 13111: useIsCheckpointWide ===

// Module 13111 (useIsCheckpointWide)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1502 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/checkpoint/native/useIsCheckpointWide.tsx");

export default function useIsCheckpointWide() {
  const size = useWindowDimensionsDefault({ ignoreKeyboard: true });
  return size.width / size.height >= 1.2;
};
export const CHECKPOINT_WIDE_MAX_WIDTH = 880;