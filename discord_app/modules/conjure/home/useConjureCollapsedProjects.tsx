// === Module 19503: useConjureCollapsedProjects ===

// Module 19503 (useConjureCollapsedProjects)
import _slicedToArray from "module_32" /* 32 */;
import noop from "module_19" /* 19 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/home/useConjureCollapsedProjects.tsx");

export default function useConjureCollapsedProjects(arr) {
  const setExpanded = _slicedToArray(noop.useState(false), 2);
  const expanded = setExpanded[0];
  const collapsible = arr.length > 5;
  let visibleProjects = arr;
  if (collapsible) {
    visibleProjects = arr;
    if (!expanded) {
      visibleProjects = arr.slice(0, 5);
    }
  }
  return { visibleProjects, collapsible, expanded, setExpanded: setExpanded[1] };
};
export const CONJURE_COLLAPSED_PROJECT_COUNT = 5;