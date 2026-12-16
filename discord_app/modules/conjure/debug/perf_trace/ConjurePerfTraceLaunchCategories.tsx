// discord_app/modules/conjure/debug/perf_trace/ConjurePerfTraceLaunchCategories.tsx
import ConjurePerfTraceCategorySet from "ConjurePerfTraceCategorySet.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const LaunchCategory = {
  CLIENT: "client",
  API: "api",
  APPLICATION_ROUTER: "application_router",
  CONJURE_ROUTER: "conjure_router",
  APP: "app",
  NETWORK: "network",
  BROWSER_CACHE: "browser_cache",
  CONJURE_MARK: "conjure_mark",
  UNATTRIBUTED: "unattributed",
};
const obj2 = { categories: null, colorSlots: null, categorize: null, sharedTime: null, summary: null };
const items = [
  { id: LaunchCategory.CLIENT, label: "Discord client" },
  { id: LaunchCategory.API, label: "Discord API" },
  { id: LaunchCategory.APPLICATION_ROUTER, label: "Application router" },
  { id: LaunchCategory.CONJURE_ROUTER, label: "Conjure router" },
  { id: LaunchCategory.APP, label: "App" },
  { id: LaunchCategory.NETWORK, label: "Network" },
  { id: LaunchCategory.BROWSER_CACHE, label: "Browser cache" },
  { id: LaunchCategory.CONJURE_MARK, label: "Conjure marks" },
  { id: LaunchCategory.UNATTRIBUTED, label: "Unattributed" },
];
obj2.categories = items;
const items1 = [0, 7, 2, 4, 1, 6, 3, 5, ConjurePerfTraceCategorySet.PERF_NEUTRAL_COLOR_SLOT];
obj2.colorSlots = items1;
obj2.categorize = function categorize(category) {
  let UNATTRIBUTED = category.category;
  if (UNATTRIBUTED == null) {
    UNATTRIBUTED = obj.UNATTRIBUTED;
  }
  return UNATTRIBUTED;
};
obj2.sharedTime = {
  within(name) {
    return "request.wait" === name.name;
  },
  rank(category) {
    let num = 0;
    if (category.category === obj.APP) {
      num = 1;
    }
    return num;
  },
};
const result = size.fileFinishedImporting("modules/conjure/debug/perf_trace/ConjurePerfTraceLaunchCategories.tsx");

export { LaunchCategory };
export const LAUNCH_CATEGORY_SET = obj2;
