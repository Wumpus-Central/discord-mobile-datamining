// _runtime/metro/05512__.js
import ErrorMessages from "../05514_ErrorMessages.js";
import FlashList from "../05515_FlashList.js";
import _mod5535 from "05535__.js";
import _mod5536 from "05536__.js";
import _mod5574 from "05574__.js";
import RenderTargetOptions from "../05575_RenderTargetOptions.js";
import _modDef5576 from "05576__.js";
import _mod5577 from "05577__.js";
import Cancellable from "../05578_Cancellable.js";
import JSFPSMonitor from "../05579_JSFPSMonitor.js";
import _mod5581 from "05581__.js";
import runScrollBenchmark from "../05582_runScrollBenchmark.js";
import _mod5583 from "05583__.js";
import _mod5584 from "05584__.js";
import _modDef5585 from "05585__.js";
import LayoutCommitObserver from "../05586_LayoutCommitObserver.js";
import get_ActivityIndicator from "05513__.js";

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
