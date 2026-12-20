// === Module 19026: useRecomputeBlocksOnChunkBaseChange ===

// Module 19026 (useRecomputeBlocksOnChunkBaseChange)
import noop from "module_19" /* 19 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/guilds_bar/native/hooks/useRecomputeBlocksOnChunkBaseChange.tsx");

export default function useRecomputeBlocksOnChunkBaseChange(current, arg1) {
  noop.useRef(current);
  items = [current, arg1];
  const effect = noop.useEffect(() => {
    if (ref2.current !== current) {
      ref2.current = current;
      current = ref.current;
      if (!tmp3) {
        const blocks = current.computeBlocks();
      }
      tmp3 = null == current || current.state.isFirstLayout;
    }
  }, items);
};