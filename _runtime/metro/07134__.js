// _runtime/metro/07134__.js
import ErrorMessages from "../07136_ErrorMessages.js";
import FlashList from "../07137_FlashList.js";
import _mod7157 from "07157__.js";
import _mod7158 from "07158__.js";
import _mod7196 from "07196__.js";
import RenderTargetOptions from "../07197_RenderTargetOptions.js";
import _modDef7198 from "07198__.js";
import _mod7199 from "07199__.js";
import Cancellable from "../07200_Cancellable.js";
import JSFPSMonitor from "../07201_JSFPSMonitor.js";
import _mod7203 from "07203__.js";
import runScrollBenchmark from "../07204_runScrollBenchmark.js";
import _mod7205 from "07205__.js";
import _mod7206 from "07206__.js";
import _modDef7207 from "07207__.js";
import LayoutCommitObserver from "../07208_LayoutCommitObserver.js";
import get_ActivityIndicator from "07135__.js";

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
