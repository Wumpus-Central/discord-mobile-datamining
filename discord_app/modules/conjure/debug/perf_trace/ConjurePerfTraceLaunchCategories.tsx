// discord_app/modules/conjure/debug/perf_trace/ConjurePerfTraceLaunchCategories.tsx
import ConjurePerfTraceCategorySet from "ConjurePerfTraceCategorySet.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const LaunchCategory = {
  CLIENT: "client",
  API: "api",
  APPLICATION_ROUTER: "application_router",
  CONJURE_ROUTER: "conjure_router",
  CLOUDFLARE: "cloudflare",
  APP: "app",
  NETWORK: "network",
  BROWSER_CACHE: "browser_cache",
  CONJURE_MARK: "conjure_mark",
  UNATTRIBUTED: "unattributed",
};
const items = [
  { id: LaunchCategory.CLIENT, label: "Discord client" },
  { id: LaunchCategory.API, label: "Discord API" },
  { id: LaunchCategory.APPLICATION_ROUTER, label: "Application router" },
  { id: LaunchCategory.CONJURE_ROUTER, label: "Conjure router" },
  { id: LaunchCategory.CLOUDFLARE, label: "Cloudflare" },
  { id: LaunchCategory.APP, label: "App" },
  { id: LaunchCategory.NETWORK, label: "Network" },
  { id: LaunchCategory.BROWSER_CACHE, label: "Browser cache" },
  { id: LaunchCategory.CONJURE_MARK, label: "Conjure marks" },
  { id: LaunchCategory.UNATTRIBUTED, label: "Unattributed" },
];
const items1 = [0, 7, 2, 4, 5, 1, 6, 3, 8, ConjurePerfTraceCategorySet.PERF_NEUTRAL_COLOR_SLOT];
const items2 = [LaunchCategory.NETWORK, 1];
const items3 = [items2];
const items4 = [LaunchCategory.APP, 2];
items3[1] = items4;
const map = new Map(items3);
const items5 = [,];
({ CLOUDFLARE: arr6[0], API: arr6[1] } = LaunchCategory);
const set = new Set(items5);
const result = size.fileFinishedImporting("modules/conjure/debug/perf_trace/ConjurePerfTraceLaunchCategories.tsx");

export { LaunchCategory };
export const LAUNCH_CATEGORY_SET = {
  categories: items,
  colorSlots: items1,
  categorize(category) {
    let UNATTRIBUTED = category.category;
    if (UNATTRIBUTED == null) {
      UNATTRIBUTED = obj.UNATTRIBUTED;
    }
    return UNATTRIBUTED;
  },
  sharedTime: {
    within(name) {
      return "request.wait" === name.name;
    },
    rank(category) {
      let num = map.get(category.category);
      if (num == null) {
        num = 0;
      }
      return num;
    },
    wins(category) {
      return set.has(category.category);
    },
  },
  summary: null,
};
