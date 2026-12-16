// discord_app/actions/GIFPickerActionCreators.tsx
import DispatcherDefault from "../Dispatcher.tsx";
import util from "../intl/index.native.tsx";
import frecency_user_settings from "../../discord_common/js/packages/protos/discord_protos/discord_users/v1/frecency_user_settings.tsx";
import AnalyticsUtilsDefault from "../utils/AnalyticsUtils.tsx";
import v1 from "../../_runtime/01272_v1.js";
import HTTPUtils from "../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import URLUtilsDefault from "../utils/URLUtils.tsx";
import AppAnalyticsUtilsDefault from "../modules/app_analytics/AppAnalyticsUtils.tsx";
import AlertActionCreatorsDefault from "AlertActionCreators.tsx";
import AttachmentUrlUtilsAll from "../modules/messages/AttachmentUrlUtils.tsx";
import ExpressionPickerSession from "../modules/expression_picker/ExpressionPickerSession.tsx";
import GifProvider from "../modules/gif_picker/GifProvider.tsx";
import GIFPickerUtils from "../utils/GIFPickerUtils.tsx";
import FavoriteGIFCategoryUtils from "../modules/gif_picker/FavoriteGIFCategoryUtils.tsx";
import LocaleStore from "../modules/user_settings/LocaleStore.tsx";
import GIFPickerViewStore from "../stores/views/GIFPickerViewStore.tsx";
import apply from "../../_runtime/00012_apply.js";

const require = globalThis.__r;

require = fn;
function trackSearchResultViewed(totalResults, type) {
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  ({ startTime, location: _location } = obj);
  const merged = Object.assign(obj, Object.assign({ startTime: 0, location: 0 }));
  const obj4 = {};
  const analyticsID = GIFPickerViewStore.getAnalyticsID();
  const merged1 = Object.assign({ offset: 0, limit: null, totalResults: totalResults.length });
  const merged2 = Object.assign(merged);
  obj4.results = totalResults.length;
  const result = GIFPickerUtils.calculateAnalyticsMetadata(analyticsID, type, obj4);
  if (null == startTime) {
    let obj5 = {};
  } else {
    obj5 = { load_duration_ms: null };
    const _Date = Date;
    obj5.load_duration_ms = Date.now() - startTime;
  }
  const obj2 = { offset: 0, limit: null, totalResults: totalResults.length };
  const obj7 = {};
  const obj6 = AppAnalyticsUtilsDefault;
  const merged3 = Object.assign(ExpressionPickerSession.getSearchSessionPayload());
  const merged4 = Object.assign(result);
  const merged5 = Object.assign(obj5);
  if (null == _location) {
    let obj8 = {};
  } else {
    obj8 = { location: _location };
  }
  const merged6 = Object.assign(obj8);
  obj7.gif_provider = GifProvider.GIF_PROVIDER;
  obj6.trackWithMetadata(constants.SEARCH_RESULT_VIEWED, obj7);
  const tmp2Result = ExpressionPickerSession;
}
function doSearchRequest(q, arg1, limit, location) {
  _require = q;
  importDefault = arg1;
  dependencyMap = location;
  LocaleStore = Date.now();
  if (null != arg1) {
    const obj2 = {};
    obj2[arg1] = 1;
    let obj = obj2;
  } else {
    obj = {};
  }
  const obj4 = {};
  const obj3 = AppAnalyticsUtilsDefault;
  const merged = Object.assign(require("ExpressionPickerSession").getSearchSessionPayload());
  obj4.search_type = constants3.GIF;
  obj4.load_id = GIFPickerViewStore.getAnalyticsID();
  obj4.num_modifiers = Object.keys(obj).length;
  obj4.modifiers = obj;
  if (null == location) {
    let obj7 = {};
  } else {
    obj7 = { location };
  }
  const merged1 = Object.assign(obj7);
  obj4.gif_provider = require("GifProvider").GIF_PROVIDER;
  obj3.trackWithMetadata(constants.SEARCH_STARTED, obj4);
  const HTTP = tmp2(1288).HTTP;
  const request = { url: constants2.GIFS_SEARCH, query: null, oldFormErrors: true, rejectWithError: true };
  const obj5 = require("ExpressionPickerSession");
  request.query = { q, media_format: GIFPickerViewStore.getSelectedFormat(), locale: LocaleStore.locale, limit };
  value = HTTP.get(request);
  value.then(
    (body) => {
      body = body.body;
      trackSearchResultViewed(body, closure_1, { startTime, limit, location: _location });
      DispatcherDefault.dispatch({ type: "GIF_PICKER_QUERY_SUCCESS", query, items: body });
    },
    () => DispatcherDefault.dispatch({ type: "GIF_PICKER_QUERY_FAILURE", query }),
  );
  const obj8 = { q, media_format: GIFPickerViewStore.getSelectedFormat(), locale: LocaleStore.locale, limit };
}
function addFavoriteGIFToSettings(gifs, src, arg2) {
  const values = Object.values(gifs.gifs);
  let num = apply.max(values.map((order) => order.order));
  if (num == null) {
    num = 0;
  }
  if (obj2.test(src.src)) {
    if (null != src.gifSrc) {
      if ("" !== src.gifSrc) {
        const toURLSafeResult = URLUtilsDefault.toURLSafe(src.src);
        let tmp8 = null != toURLSafeResult;
        if (tmp8) {
          let result = AttachmentUrlUtilsAll.isExternalProxiedAttachmentUrl(toURLSafeResult);
          if (!result) {
            result = AttachmentUrlUtilsAll.isAttachmentPathUrl(toURLSafeResult);
            const tmp9Result = AttachmentUrlUtilsAll;
          }
          tmp8 = result;
        }
        let obj9 = src;
        if (tmp8) {
          obj9 = src;
          if (re16.test(src)) {
            const str2 = URLUtilsDefault.toURLSafe(src);
            let tmp12 = src;
            if (null != str2) {
              const formatted = str2.pathname.toLowerCase();
              let endsWithResult1 = formatted.endsWith(".avif");
              const endsWithResult = formatted.endsWith(".webp");
              if (!endsWithResult) {
                tmp12 = src;
              }
              if (!endsWithResult1) {
                endsWithResult1 = endsWithResult2;
              }
              if (endsWithResult1) {
                const searchParams = str2.searchParams;
                const result1 = searchParams.set("format", "webp");
              }
              const searchParams2 = str2.searchParams;
              const result2 = searchParams2.set("animated", "true");
              src = str2.toString();
              endsWithResult2 = formatted.endsWith(".gif");
            }
            obj9 = tmp12;
            const tmpResult7 = URLUtilsDefault;
          }
        }
        let combined = obj9;
        if (obj9.startsWith("//")) {
          const _HermesInternal = HermesInternal;
          combined = "https:" + obj9;
        }
        if (re16.test(combined)) {
          let format = frecency_user_settings.GIFType.IMAGE;
        } else {
          format = src.format;
        }
        let url = src.url;
        const tmpResult = URLUtilsDefault;
        const toURLSafeResult1 = URLUtilsDefault.toURLSafe(url);
        let tmp22 = url;
        if (null != toURLSafeResult1) {
          if (obj12.isAttachmentPathUrl(toURLSafeResult1)) {
            const tmp23Result = AttachmentUrlUtilsAll;
            url = AttachmentUrlUtilsAll.removeSignedUrlParameters(toURLSafeResult1).toString();
            const str9 = AttachmentUrlUtilsAll.removeSignedUrlParameters(toURLSafeResult1);
          }
          tmp22 = url;
          obj12 = AttachmentUrlUtilsAll;
        }
        const obj3 = {};
        const merged = Object.assign(src);
        obj3.src = combined;
        obj3.format = format;
        obj3.order = num + 1;
        let categoryIds;
        if (gifs.gifs[tmp22] != null) {
          categoryIds = tmp27.categoryIds;
        }
        if (categoryIds == null) {
          categoryIds = [];
        }
        obj3.categoryIds = categoryIds;
        gifs.gifs[tmp22] = obj3;
        if (null != arg2) {
          const obj15 = FavoriteGIFCategoryUtils;
          const result3 = obj15.setFavoriteGIFInCategory(gifs, tmp22, arg2, true);
        }
        const FavoriteGIFs = frecency_user_settings.FavoriteGIFs;
        if (FavoriteGIFs.toBinary(gifs).length > refs) {
          const obj5 = { title: null, body: null };
          const intl = util.intl;
          obj5.title = intl.string(util.t["+XYXtZ"]);
          const intl2 = util.intl;
          obj5.body = intl2.string(util.t.YSDH9n);
          AlertActionCreatorsDefault.show(obj5);
          return false;
        } else {
          const sizeResult = apply.size(gifs.gifs);
          if (sizeResult > 2) {
            gifs.hideTooltip = true;
          }
          const tmpResult10 = apply;
          const obj6 = { total_num_favorited: sizeResult };
          AnalyticsUtilsDefault.track(constants.GIF_FAVORITED, obj6);
          return true;
        }
        const tmpResult8 = URLUtilsDefault;
      }
      src = src.gifSrc;
    }
  }
  obj2 = /\.(mp4|webm)(\?|$)/i;
  const toURLSafeResult2 = URLUtilsDefault.toURLSafe(src.src);
  let tmp4 = null != toURLSafeResult2;
  if (tmp4) {
    let result4 = AttachmentUrlUtilsAll.isExternalProxiedAttachmentUrl(toURLSafeResult2);
    if (!result4) {
      result4 = AttachmentUrlUtilsAll.isAttachmentPathUrl(toURLSafeResult2);
      const tmp5Result = AttachmentUrlUtilsAll;
    }
    tmp4 = result4;
  }
  src = src.src;
  const tmpResult12 = URLUtilsDefault;
}
const Constants = fn(1071);
({
  AnalyticEvents: closure_6,
  Endpoints: metroImportDefault,
  SearchTypes: closure_8,
  GIFPickerResultTypes: closure_9,
} = Constants);
const UserSettingsConstants = fn(1081);
({ MAX_FAVORITE_GIFS_SIZE: closure_10, UserSettingsDelay: closure_11 } = UserSettingsConstants);
const re12 = /-/g;
let closure_15 = apply.debounce(doSearchRequest, 250);
const re16 = /\.(webp|avif|gif)(\?|$)/i;
const size = fn(2);
let result = size.fileFinishedImporting("actions/GIFPickerActionCreators.tsx");

export function trackSearchStart(arg0, location) {
  if (null != arg0) {
    const obj2 = {};
    obj2[arg0] = 1;
    let obj = obj2;
  } else {
    obj = {};
  }
  const obj4 = {};
  const obj3 = AppAnalyticsUtilsDefault;
  const merged = Object.assign(ExpressionPickerSession.getSearchSessionPayload());
  obj4.search_type = constants3.GIF;
  obj4.load_id = GIFPickerViewStore.getAnalyticsID();
  obj4.num_modifiers = Object.keys(obj).length;
  obj4.modifiers = obj;
  if (null == location) {
    let obj6 = {};
  } else {
    obj6 = { location };
  }
  const merged1 = Object.assign(obj6);
  obj4.gif_provider = GifProvider.GIF_PROVIDER;
  obj3.trackWithMetadata(constants.SEARCH_STARTED, obj4);
}
export { trackSearchResultViewed };
export function search(query, arg1, arg2) {
  let flag = arg2;
  if (arg2 === undefined) {
    flag = false;
  }
  if ("" === query) {
    DispatcherDefault.dispatch({ type: "GIF_PICKER_QUERY", query: "" });
  } else {
    const obj2 = { type: "GIF_PICKER_QUERY", query };
    DispatcherDefault.dispatch(obj2);
    if (flag) {
      doSearchRequest(query, arg1, limit, location);
    } else {
      closure_15(query, arg1, limit, location);
    }
  }
}
export function fetchSuggestions(resultQuery) {
  _require = resultQuery;
  let tmp = "" !== resultQuery;
  if (tmp) {
    tmp = null != resultQuery;
  }
  if (tmp) {
    const HTTP = require("HTTPUtils").HTTP;
    const request = { url: constants2.GIFS_SUGGEST, query: null, oldFormErrors: true, rejectWithError: true };
    const obj = { q: resultQuery, limit: 5, locale: LocaleStore.locale };
    request.query = obj;
    value = HTTP.get(request);
    value.then((body) => {
      DispatcherDefault.dispatch({ type: "GIF_PICKER_SUGGESTIONS_SUCCESS", query, items: body.body });
    });
  }
}
export function resetSearch() {
  DispatcherDefault.dispatch({ type: "GIF_PICKER_QUERY", query: "" });
}
export function trackSelectGIF(arg0) {
  ({ query, gifId, location: _location } = arg0);
  ({ type, index, offset, limit, results, totalResults } = arg0);
  const result = ExpressionPickerSession.recordExpressionPickerSelection();
  const result1 = GIFPickerUtils.calculateAnalyticsMetadata(GIFPickerViewStore.getAnalyticsID(), type, {
    offset,
    limit,
    results,
    totalResults,
  });
  const obj4 = {};
  const obj3 = AppAnalyticsUtilsDefault;
  const merged = Object.assign(ExpressionPickerSession.getSearchResultSelectedPayload());
  const merged1 = Object.assign(result1);
  if (null == _location) {
    let obj6 = {};
  } else {
    obj6 = { location: _location };
  }
  const merged2 = Object.assign(obj6);
  obj4.index_num = index;
  obj4.source_object = "GIF Picker";
  obj4.query = query;
  obj3.trackWithMetadata(constants.SEARCH_RESULT_SELECTED, obj4);
  if (null != gifId) {
    const HTTP = HTTPUtils.HTTP;
    const request = { url: constants2.GIFS_SELECT, body: null, oldFormErrors: true, rejectWithError: true };
    const obj7 = { id: gifId, q: query };
    request.body = obj7;
    HTTP.post(request);
  }
}
export function trackSearchOpened() {
  let analyticsID = arg0;
  if (arg0 === undefined) {
    analyticsID = GIFPickerViewStore.getAnalyticsID();
  }
  const obj2 = {};
  const obj = AppAnalyticsUtilsDefault;
  const merged = Object.assign(ExpressionPickerSession.getSearchSessionPayload());
  obj2.search_type = constants3.GIF;
  obj2.load_id = analyticsID;
  obj.trackWithMetadata(constants.SEARCH_OPENED, obj2);
}
export function initializeSearch() {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  let flag = obj.trackOpened;
  if (flag === undefined) {
    flag = true;
  }
  const replaced = v1.v4().replace(re12, "");
  if (flag) {
    let analyticsID = replaced;
    if (replaced === undefined) {
      analyticsID = GIFPickerViewStore.getAnalyticsID();
    }
    const obj4 = {};
    const obj3 = AppAnalyticsUtilsDefault;
    const merged = Object.assign(ExpressionPickerSession.getSearchSessionPayload());
    obj4.search_type = constants3.GIF;
    obj4.load_id = analyticsID;
    obj3.trackWithMetadata(constants.SEARCH_OPENED, obj4);
    const tmpResult = ExpressionPickerSession;
  }
  const str = v1.v4();
  DispatcherDefault.dispatch({ type: "GIF_PICKER_INITIALIZE", analyticsID: replaced });
}
export function fetchTrending() {
  const HTTP = HTTPUtils.HTTP;
  const request = {
    url: constants2.GIFS_TRENDING,
    query: { locale: LocaleStore.locale, media_format: GIFPickerViewStore.getSelectedFormat() },
    oldFormErrors: true,
    rejectWithError: true,
  };
  value = HTTP.get(request);
  value.then((body) => {
    ({ categories, gifs } = body.body);
    DispatcherDefault.dispatch({
      type: "GIF_PICKER_TRENDING_FETCH_SUCCESS",
      trendingCategories: categories,
      trendingGIFPreview: gifs[0],
    });
  });
}
export function fetchTrendingGIFs(limit) {
  _require = limit;
  importDefault = Date.now();
  const TRENDING_GIFS = constants4.TRENDING_GIFS;
  if (null != TRENDING_GIFS) {
    const obj2 = {};
    obj2[TRENDING_GIFS] = 1;
    let obj = obj2;
  } else {
    obj = {};
  }
  const obj4 = {};
  const obj3 = AppAnalyticsUtilsDefault;
  const merged = Object.assign(require("ExpressionPickerSession").getSearchSessionPayload());
  obj4.search_type = constants3.GIF;
  obj4.load_id = GIFPickerViewStore.getAnalyticsID();
  obj4.num_modifiers = Object.keys(obj).length;
  obj4.modifiers = obj;
  const merged1 = Object.assign({});
  obj4.gif_provider = require("GifProvider").GIF_PROVIDER;
  obj3.trackWithMetadata(constants.SEARCH_STARTED, obj4);
  const HTTP = require("HTTPUtils").HTTP;
  const request = { url: constants2.GIFS_TRENDING_GIFS, query: null, oldFormErrors: true, rejectWithError: true };
  const obj5 = require("ExpressionPickerSession");
  request.query = { media_format: GIFPickerViewStore.getSelectedFormat(), locale: LocaleStore.locale, limit };
  value = HTTP.get(request);
  value.then(
    (body) => {
      body = body.body;
      trackSearchResultViewed(body, constants4.TRENDING_GIFS, { startTime, limit });
      DispatcherDefault.dispatch({ type: "GIF_PICKER_QUERY_SUCCESS", items: body });
    },
    () => {
      startTime(dependencyMap[9]).dispatch({ type: "GIF_PICKER_QUERY_FAILURE" });
    },
  );
}
export function gifUrlKey(uri) {
  let str1 = uri;
  const toURLSafeResult = URLUtilsDefault.toURLSafe(uri);
  let tmp4 = uri;
  if (null != toURLSafeResult) {
    if (obj2.isAttachmentPathUrl(toURLSafeResult)) {
      const tmp5Result = AttachmentUrlUtilsAll;
      str1 = AttachmentUrlUtilsAll.removeSignedUrlParameters(toURLSafeResult).toString();
      const str = AttachmentUrlUtilsAll.removeSignedUrlParameters(toURLSafeResult);
    }
    tmp4 = str1;
    obj2 = AttachmentUrlUtilsAll;
  }
  return tmp4;
}
export function addFavoriteGIF(size, arg1) {
  _require = size;
  closure_1 = arg1;
  const FrecencyUserSettingsActionCreators =
    require("UserSettingsProtoActionCreators").FrecencyUserSettingsActionCreators;
  FrecencyUserSettingsActionCreators.updateAsync(
    "favoriteGifs",
    async (gifs) => addFavoriteGIFToSettings(gifs, closure_0, closure_1),
    constants5.INFREQUENT_USER_ACTION,
  );
}
export { addFavoriteGIFToSettings };
export function removeFavoriteGIF(uri) {
  _require = uri;
  const FrecencyUserSettingsActionCreators =
    require("UserSettingsProtoActionCreators").FrecencyUserSettingsActionCreators;
  FrecencyUserSettingsActionCreators.updateAsync(
    "favoriteGifs",
    async (gifs) => {
      if (closure_0 in gifs.gifs) {
        delete tmp[tmp2];
      } else {
        const toURLSafeResult = URLUtilsDefault.toURLSafe(closure_0);
        if (null != toURLSafeResult) {
          if (obj2.isAttachmentPathUrl(toURLSafeResult)) {
            const tmp10Result = AttachmentUrlUtilsAll;
            const str1 = AttachmentUrlUtilsAll.removeSignedUrlParameters(toURLSafeResult).toString();
            const str = AttachmentUrlUtilsAll.removeSignedUrlParameters(toURLSafeResult);
          }
          obj2 = AttachmentUrlUtilsAll;
        }
        delete tmp[tmp3];
      }
      const obj3 = { total_num_favorited: null };
      const obj4 = AnalyticsUtilsDefault;
      obj3.total_num_favorited = apply.size(gifs.gifs);
      obj4.track(constants.GIF_UNFAVORITED, obj3);
    },
    constants5.INFREQUENT_USER_ACTION,
  );
}
export function fetchTrendingSearchTerms() {
  const HTTP = HTTPUtils.HTTP;
  const request = {
    url: constants2.GIFS_TRENDING_SEARCH,
    query: { limit: 5, locale: LocaleStore.locale },
    oldFormErrors: true,
    rejectWithError: true,
  };
  value = HTTP.get(request);
  value.then((items) => {
    DispatcherDefault.dispatch({ type: "GIF_PICKER_TRENDING_SEARCH_TERMS_SUCCESS", items: items.body });
  });
}
