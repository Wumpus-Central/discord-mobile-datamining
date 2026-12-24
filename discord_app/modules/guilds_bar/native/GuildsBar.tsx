// discord_app/modules/guilds_bar/native/GuildsBar.tsx
import NativeViewDefault from "../../core/native/NativeView.tsx";
import FastListDefault from "../../../lib/native/FastList.tsx";
import StartupProfilerDefault from "../../app_startup/StartupProfiler.tsx";
import registerSidebarVisibilityMethods from "utils/registerSidebarVisibilityMethods.tsx";
import useGuildsBarGestureDefault from "hooks/useGuildsBarGesture.tsx";
import useGuildsBarPropsDefault from "hooks/useGuildsBarProps.tsx";
import useRecomputeBlocksOnChunkBaseChangeDefault from "hooks/useRecomputeBlocksOnChunkBaseChange.tsx";
import GuildsBarDragPreviewDefault from "GuildsBarDragPreview.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5398);
let closure_6 = createStyles.createStyles({ wrapper: { position: "relative", overflow: "visible", flex: 1 } });
const size = fn(2);
let result = size.fileFinishedImporting("modules/guilds_bar/native/GuildsBar.tsx");

export default noop.memo(function GuildsBar(enableHome) {
  let flag = enableHome.enableHome;
  if (flag === undefined) {
    flag = false;
  }
  const tmp4 = useGuildsBarGestureDefault();
  const fastListRef = tmp4.fastListRef;
  ({ scrollPosition, gesture, scrollerRef, persistantKeys, onFastListScroll, onFastListScrollWorklet } = tmp4);
  const tmp = closure_6();
  ({ listProps, listDataProps } = useGuildsBarPropsDefault(fastListRef));
  items = [fastListRef];
  const effect = noop.useEffect(() => {
    const result = registerSidebarVisibilityMethods.registerGuildVisibilityMethod(fastListRef);
  }, items);
  useRecomputeBlocksOnChunkBaseChangeDefault(listProps.chunkBase, fastListRef);
  const obj = { profile: null, children: null };
  const tmp5 = useGuildsBarPropsDefault(fastListRef);
  obj.profile = fastListRef(12368).Profiles.Guilds;
  const obj2 = { gesture, children: null };
  const obj3 = { style: tmp.wrapper, collapsable: false, nativeID: "guilds-bar-view", children: null };
  const tmp9 = StartupProfilerDefault;
  const obj4 = {};
  const tmp11 = NativeViewDefault;
  const merged = Object.assign(listProps);
  const merged1 = Object.assign(listDataProps);
  obj4.ref = fastListRef;
  obj4.manualRef = scrollerRef;
  obj4.disableContentWrappers = true;
  obj4.onScroll = onFastListScroll;
  obj4.onScrollWorklet = onFastListScrollWorklet;
  obj4.scrollPosValue = scrollPosition;
  obj4.stickySectionsVariant = "sticky-mount";
  obj4.optimizeListItemRender = true;
  obj4.persistantKeys = persistantKeys;
  obj4.disableRecyclingOnFullCompute = true;
  let obj5;
  if (flag) {
    obj5 = { overflow: "visible" };
  }
  obj4.style = obj5;
  obj4.nativeID = "guilds-bar-fast-list";
  const items1 = [closure_4(FastListDefault, obj4), closure_4(GuildsBarDragPreviewDefault, {})];
  obj3.children = items1;
  obj2.children = closure_5(tmp11, obj3);
  obj.children = closure_4(fastListRef(7189).GestureDetector, obj2);
  return closure_4(tmp9, obj);
});
