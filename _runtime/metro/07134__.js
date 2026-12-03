// === Module 7134: ? ===

// Module 7134
import ErrorMessages from "ErrorMessages" /* 7136 */;
import FlashList from "FlashList" /* 7137 */;
import _mod7157 from "module_7157" /* 7157 */;
import _mod7158 from "module_7158" /* 7158 */;
import _mod7196 from "module_7196" /* 7196 */;
import RenderTargetOptions from "RenderTargetOptions" /* 7197 */;
import _modDef7198 from "module_7198" /* 7198 */;
import _mod7199 from "module_7199" /* 7199 */;
import Cancellable from "Cancellable" /* 7200 */;
import JSFPSMonitor from "JSFPSMonitor" /* 7201 */;
import _mod7203 from "module_7203" /* 7203 */;
import runScrollBenchmark from "runScrollBenchmark" /* 7204 */;
import _mod7205 from "module_7205" /* 7205 */;
import _mod7206 from "module_7206" /* 7206 */;
import _modDef7207 from "module_7207" /* 7207 */;
import LayoutCommitObserver from "LayoutCommitObserver" /* 7208 */;
import get_ActivityIndicator from "module_7135" /* 7135 */;

if (get_ActivityIndicator.isNewArch()) {
  exports.FlashList = FlashList.FlashList;
  exports.FlashListRef = _mod7196.FlashListRef;
  exports.FlashListProps = RenderTargetOptions.FlashListProps;
  exports.ListRenderItem = RenderTargetOptions.ListRenderItem;
  exports.ListRenderItemInfo = RenderTargetOptions.ListRenderItemInfo;
  exports.RenderTarget = RenderTargetOptions.RenderTarget;
  exports.RenderTargetOptions = RenderTargetOptions.RenderTargetOptions;
  exports.AnimatedFlashList = _modDef7198;
  exports.useBenchmark = _mod7199.useBenchmark;
  exports.BenchmarkParams = _mod7199.BenchmarkParams;
  exports.BenchmarkResult = _mod7199.BenchmarkResult;
  exports.useDataMultiplier = _mod7203.useDataMultiplier;
  exports.useFlatListBenchmark = runScrollBenchmark.useFlatListBenchmark;
  exports.FlatListBenchmarkParams = runScrollBenchmark.FlatListBenchmarkParams;
  exports.useLayoutState = _mod7157.useLayoutState;
  exports.useRecyclingState = _mod7205.useRecyclingState;
  exports.useMappingHelper = _mod7206.useMappingHelper;
  exports.JSFPSMonitor = JSFPSMonitor.JSFPSMonitor;
  exports.JSFPSResult = JSFPSMonitor.JSFPSResult;
  exports.autoScroll = Cancellable.autoScroll;
  exports.Cancellable = Cancellable.Cancellable;
  exports.ViewToken = _modDef7207;
  exports.useFlashListContext = _mod7158.useFlashListContext;
  exports.LayoutCommitObserver = LayoutCommitObserver.LayoutCommitObserver;
  exports.LayoutCommitObserverProps = LayoutCommitObserver.LayoutCommitObserverProps;
} else {
  const _Error = Error;
  const error = new Error(ErrorMessages.ErrorMessages.flashListV2OnlySupportsNewArchitecture);
  throw error;
}