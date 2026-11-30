// === Module 5512: ? ===

// Module 5512
import ErrorMessages from "ErrorMessages" /* 5514 */;
import FlashList from "FlashList" /* 5515 */;
import _mod5535 from "module_5535" /* 5535 */;
import _mod5536 from "module_5536" /* 5536 */;
import _mod5574 from "module_5574" /* 5574 */;
import RenderTargetOptions from "RenderTargetOptions" /* 5575 */;
import _modDef5576 from "module_5576" /* 5576 */;
import _mod5577 from "module_5577" /* 5577 */;
import Cancellable from "Cancellable" /* 5578 */;
import JSFPSMonitor from "JSFPSMonitor" /* 5579 */;
import _mod5581 from "module_5581" /* 5581 */;
import runScrollBenchmark from "runScrollBenchmark" /* 5582 */;
import _mod5583 from "module_5583" /* 5583 */;
import _mod5584 from "module_5584" /* 5584 */;
import _modDef5585 from "module_5585" /* 5585 */;
import LayoutCommitObserver from "LayoutCommitObserver" /* 5586 */;
import get_ActivityIndicator from "module_5513" /* 5513 */;

if (get_ActivityIndicator.isNewArch()) {
  exports.FlashList = FlashList.FlashList;
  exports.FlashListRef = _mod5574.FlashListRef;
  exports.FlashListProps = RenderTargetOptions.FlashListProps;
  exports.ListRenderItem = RenderTargetOptions.ListRenderItem;
  exports.ListRenderItemInfo = RenderTargetOptions.ListRenderItemInfo;
  exports.RenderTarget = RenderTargetOptions.RenderTarget;
  exports.RenderTargetOptions = RenderTargetOptions.RenderTargetOptions;
  exports.AnimatedFlashList = _modDef5576;
  exports.useBenchmark = _mod5577.useBenchmark;
  exports.BenchmarkParams = _mod5577.BenchmarkParams;
  exports.BenchmarkResult = _mod5577.BenchmarkResult;
  exports.useDataMultiplier = _mod5581.useDataMultiplier;
  exports.useFlatListBenchmark = runScrollBenchmark.useFlatListBenchmark;
  exports.FlatListBenchmarkParams = runScrollBenchmark.FlatListBenchmarkParams;
  exports.useLayoutState = _mod5535.useLayoutState;
  exports.useRecyclingState = _mod5583.useRecyclingState;
  exports.useMappingHelper = _mod5584.useMappingHelper;
  exports.JSFPSMonitor = JSFPSMonitor.JSFPSMonitor;
  exports.JSFPSResult = JSFPSMonitor.JSFPSResult;
  exports.autoScroll = Cancellable.autoScroll;
  exports.Cancellable = Cancellable.Cancellable;
  exports.ViewToken = _modDef5585;
  exports.useFlashListContext = _mod5536.useFlashListContext;
  exports.LayoutCommitObserver = LayoutCommitObserver.LayoutCommitObserver;
  exports.LayoutCommitObserverProps = LayoutCommitObserver.LayoutCommitObserverProps;
} else {
  const _Error = Error;
  const error = new Error(ErrorMessages.ErrorMessages.flashListV2OnlySupportsNewArchitecture);
  throw error;
}