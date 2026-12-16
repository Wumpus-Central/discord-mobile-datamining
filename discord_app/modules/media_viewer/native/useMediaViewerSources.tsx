// discord_app/modules/media_viewer/native/useMediaViewerSources.tsx
import ZustandStore from "../../../lib/ZustandStore.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const zustandStore = ZustandStore.createZustandStore(() => {
  const obj = { sources: [], firstIndex: 0, userRevealedIndexes: new Set() };
  return obj;
});
const result = size.fileFinishedImporting("modules/media_viewer/native/useMediaViewerSources.tsx");

export const MediaViewerSourcesStore = zustandStore;
export function setMediaViewerSources(sources) {
  let initialIndex = sources.initialIndex;
  if (initialIndex === undefined) {
    initialIndex = null;
  }
  if (null != initialIndex) {
    const _Set2 = Set;
    items = [initialIndex];
    set = new Set(items);
  } else {
    const _Set = Set;
    set = new Set();
  }
  zustandStore.setState({ sources: sources.sources, firstIndex: 0, userRevealedIndexes: set });
}
export function prependMediaViewerSources(mediaViewerSources) {
  state = zustandStore.getState();
  const obj = { sources: null, firstIndex: state.firstIndex - mediaViewerSources.length };
  items = [...state.sources];
  obj.sources = items;
  zustandStore.setState(obj);
}
export function updateMediaViewerSources(items) {
  zustandStore.setState({ sources: items });
}
export function removeSpoiler(arg0) {
  const field = zustandStore.getField("userRevealedIndexes");
  if (!field.has(arg0)) {
    const _Set = Set;
    set = new Set(field);
    set.add(arg0);
    const obj2 = { userRevealedIndexes: set };
    zustandStore.setState(obj2);
  }
}
export function toggleSpoiler(index) {
  set = new Set(zustandStore.getField("userRevealedIndexes"));
  if (set.has(index)) {
    set.delete(index);
  } else {
    set.add(index);
  }
  zustandStore.setState({ userRevealedIndexes: set });
}
