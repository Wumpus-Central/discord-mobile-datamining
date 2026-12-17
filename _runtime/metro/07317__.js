// _runtime/metro/07317__.js
import ErrorMessages from "../07319_ErrorMessages.js";
import FlashList from "../07320_FlashList.js";
import _mod7340 from "07340__.js";
import _mod7341 from "07341__.js";
import _mod7379 from "07379__.js";
import RenderTargetOptions from "../07380_RenderTargetOptions.js";
import _modDef7381 from "07381__.js";
import _mod7382 from "07382__.js";
import Cancellable from "../07383_Cancellable.js";
import JSFPSMonitor from "../07384_JSFPSMonitor.js";
import _mod7386 from "07386__.js";
import runScrollBenchmark from "../07387_runScrollBenchmark.js";
import _mod7388 from "07388__.js";
import _mod7389 from "07389__.js";
import _modDef7390 from "07390__.js";
import LayoutCommitObserver from "../07391_LayoutCommitObserver.js";
import get_ActivityIndicator from "07318__.js";

if (get_ActivityIndicator.isNewArch()) {
  exports.FlashList = FlashList.FlashList;
  exports.FlashListRef = _mod7379.FlashListRef;
  exports.FlashListProps = RenderTargetOptions.FlashListProps;
  exports.ListRenderItem = RenderTargetOptions.ListRenderItem;
  exports.ListRenderItemInfo = RenderTargetOptions.ListRenderItemInfo;
  exports.RenderTarget = RenderTargetOptions.RenderTarget;
  exports.RenderTargetOptions = RenderTargetOptions.RenderTargetOptions;
  exports.AnimatedFlashList = _modDef7381;
  exports.useBenchmark = _mod7382.useBenchmark;
  exports.BenchmarkParams = _mod7382.BenchmarkParams;
  exports.BenchmarkResult = _mod7382.BenchmarkResult;
  exports.useDataMultiplier = _mod7386.useDataMultiplier;
  exports.useFlatListBenchmark = runScrollBenchmark.useFlatListBenchmark;
  exports.FlatListBenchmarkParams = runScrollBenchmark.FlatListBenchmarkParams;
  exports.useLayoutState = _mod7340.useLayoutState;
  exports.useRecyclingState = _mod7388.useRecyclingState;
  exports.useMappingHelper = _mod7389.useMappingHelper;
  exports.JSFPSMonitor = JSFPSMonitor.JSFPSMonitor;
  exports.JSFPSResult = JSFPSMonitor.JSFPSResult;
  exports.autoScroll = Cancellable.autoScroll;
  exports.Cancellable = Cancellable.Cancellable;
  exports.ViewToken = _modDef7390;
  exports.useFlashListContext = _mod7341.useFlashListContext;
  exports.LayoutCommitObserver = LayoutCommitObserver.LayoutCommitObserver;
  exports.LayoutCommitObserverProps = LayoutCommitObserver.LayoutCommitObserverProps;
} else {
  const _Error = Error;
  const error = new Error(ErrorMessages.ErrorMessages.flashListV2OnlySupportsNewArchitecture);
  throw error;
}
