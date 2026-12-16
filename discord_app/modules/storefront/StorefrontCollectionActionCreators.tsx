// discord_app/modules/storefront/StorefrontCollectionActionCreators.tsx
import DispatcherDefault from "../../Dispatcher.tsx";
import StoreUtils from "../../utils/StoreUtils.tsx";
import getStorefrontNativeStoreQuery from "getStorefrontNativeStoreQuery.tsx";
import StorefrontCacheUtils from "StorefrontCacheUtils.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import LocaleStore from "../user_settings/LocaleStore.tsx";
import StorefrontCollectionStore from "StorefrontCollectionStore.tsx";
import StorefrontCollectionRecord from "records/StorefrontCollectionRecord.tsx";

require = fn;
function fetchCollectionsWithProducts() {
  const self = this;
  const apply = closure_9.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_9 = async function _fetchCollectionsWithProducts(arg0) {
  if (c5 === 2) {
    c5 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp5 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c5 = 2;
      if (0 === c4) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_3 = tmp3;
          closure_2 = tmp2;
          closure_130_0 = undefined;
          closure_130_1 = undefined;
          closure_130_2 = undefined;
          closure_130_3 = undefined;
          closure_130_4 = undefined;
          closure_130_5 = undefined;
          ({ collectionIds: closure_130_0, includeUnpublishedProducts } = _require);
          if (includeUnpublishedProducts === undefined) {
            includeUnpublishedProducts = false;
          }
          closure_130_1 = includeUnpublishedProducts;
          let flag = _require.includeUnpublishedCollections;
          if (flag === undefined) {
            flag = false;
          }
          closure_130_2 = flag;
          let flag2 = _require.ignoreCache;
          if (flag2 === undefined) {
            flag2 = false;
          }
          closure_130_3 = flag2;
          let flag3 = _require.includePricing;
          if (flag3 === undefined) {
            flag3 = false;
          }
          closure_130_4 = flag3;
          let storefrontNativeStoreQuery = closure_1;
          if (closure_1 === undefined) {
            storefrontNativeStoreQuery = getStorefrontNativeStoreQuery.getStorefrontNativeStoreQuery();
          }
          closure_130_5 = storefrontNativeStoreQuery;
          c4 = 1;
          c5 = 1;
          return { value: "format", done: true };
        }
      } else if (1 === tmp6) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          const request = {
            url: closure_131_7.STOREFRONT_COLLECTIONS_WITH_PRODUCTS,
            query: null,
            rejectWithError: true,
          };
          const obj6 = {};
          const merged = Object.assign(closure_130_5);
          obj6.collection_ids = closure_130_0;
          obj6.locale = closure_131_4.locale;
          obj6.with_bundled_skus = true;
          obj6.include_pricing = closure_130_4;
          obj6.include_google_sku_ids = true;
          obj6.include_unpublished_products = closure_130_1;
          obj6.include_unpublished_collections = closure_130_2;
          obj6.ignore_cache = closure_130_3;
          request.query = obj6;
          c4 = 2;
          c5 = 1;
          const obj7 = { value: closure_131_0(closure_131_2[6]).httpGetWithCountryCodeQuery(request), done: false };
          return obj7;
        }
      } else if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 3;
        const obj9 = { value, done: true };
        return obj9;
      } else {
        const collections = value.body.collections;
        c5 = 3;
        const obj = { value: collections.map(closure_131_6.fromServer), done: true };
        return obj;
      }
    } catch (tmp12) {
      c5 = tmp;
      throw tmp12;
    }
  }
};
let closure_10 = async function _maybeFetchCollectionsWithProducts(arg0) {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      let obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c7 = 2;
      if (0 === c6) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          let obj3 = { value, done: true };
          return obj3;
        } else {
          closure_3 = tmp3;
          closure_2 = tmp7;
          closure_130_0 = undefined;
          closure_130_1 = undefined;
          closure_130_2 = undefined;
          closure_130_3 = undefined;
          closure_130_4 = undefined;
          closure_130_5 = undefined;
          ({ collectionIds: closure_130_0, includeUnpublishedProducts } = _require);
          if (includeUnpublishedProducts === undefined) {
            includeUnpublishedProducts = false;
          }
          closure_130_1 = includeUnpublishedProducts;
          let flag = _require.includeUnpublishedCollections;
          if (flag === undefined) {
            flag = false;
          }
          closure_130_2 = flag;
          let flag2 = _require.ignoreCache;
          if (flag2 === undefined) {
            flag2 = false;
          }
          closure_130_3 = flag2;
          let flag3 = _require.includePricing;
          if (flag3 === undefined) {
            flag3 = false;
          }
          closure_130_4 = flag3;
          let obj5 = closure_1;
          if (closure_1 === undefined) {
            obj5 = {};
          }
          let flag4 = obj5.retryAfterError;
          if (flag4 === undefined) {
            flag4 = false;
          }
          closure_130_5 = flag4;
          let storefrontNativeStoreQuery;
          let storefrontPricingKey;
          closure_130_8 = undefined;
          closure_130_9 = undefined;
          c6 = 1;
          c7 = 1;
          return { value: "format", done: true };
        }
      } else {
        if (1 === tmp7) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            storefrontNativeStoreQuery = closure_131_0(closure_131_2[5]).getStorefrontNativeStoreQuery();
            const obj14 = closure_131_0(closure_131_2[5]);
            storefrontPricingKey = closure_131_0(closure_131_2[5]).getStorefrontPricingKey(storefrontNativeStoreQuery);
            closure_130_8 = closure_130_0.filter((item) => {
              if (Boolean(item)) {
                fetchState = fetchState.getFetchState(item);
                let tmp3 = !closure_1_5;
                if (closure_1_5) {
                  tmp3 = "error" !== fetchState;
                }
                let tmp4 = !tmp3;
                if (tmp3) {
                  let tmp6 = !needsPricing;
                  if (needsPricing) {
                    tmp6 = "success" !== fetchState;
                  }
                  if (!tmp6) {
                    tmp6 = !obj.hasPricingCoverage(item);
                  }
                  if (!tmp6) {
                    tmp6 = obj.getPricingKey(item) === closure_1_7;
                  }
                  let shouldRefetchEntryResult = !tmp6;
                  if (tmp6) {
                    const obj3 = {
                      fetchState,
                      fetchedAt: obj.getFetchedAt(item),
                      needsPricing,
                      hasPricingCoverage: obj.hasPricingCoverage(item),
                    };
                    shouldRefetchEntryResult = closure_0(dependencyMap[7]).shouldRefetchEntry(obj3);
                    const obj2 = closure_0(dependencyMap[7]);
                  }
                  tmp4 = shouldRefetchEntryResult;
                }
                return tmp4;
              } else {
                return false;
              }
            });
            if (0 !== closure_130_8.length) {
              c5 = 1;
              const obj8 = {
                type: "STOREFRONT_COLLECTIONS_WITH_PRODUCTS_FETCH",
                collectionIds: closure_130_8,
                includePricing: closure_130_4,
              };
              closure_131_1(closure_131_2[8]).dispatch(obj8);
              const obj9 = {
                collectionIds: closure_130_8,
                includeUnpublishedProducts: closure_130_1,
                includeUnpublishedCollections: closure_130_2,
                ignoreCache: closure_130_3,
                includePricing: closure_130_4,
              };
              c6 = 3;
              c7 = 1;
              const obj10 = { value: closure_131_8(obj9, storefrontNativeStoreQuery), done: false };
              return obj10;
            }
            const obj15 = closure_131_0(closure_131_2[5]);
          }
        } else {
          if (2 === tmp7) {
            c5 = 0;
            closure_130_10 = needsPricing;
            const obj11 = {
              type: "STOREFRONT_COLLECTIONS_WITH_PRODUCTS_FETCH_FAILURE",
              collectionIds: closure_130_8,
              apiError: null,
            };
            const tmp29 = new closure_131_1(closure_131_2[9])(closure_130_10);
            obj11.apiError = tmp29;
            closure_131_1(closure_131_2[8]).dispatch(obj11);
            const obj4 = closure_131_1(closure_131_2[8]);
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 !== 2) {
            closure_130_9 = value;
            const obj12 = {
              type: "STOREFRONT_COLLECTIONS_WITH_PRODUCTS_FETCH_SUCCESS",
              collectionIds: closure_130_8,
              collections: closure_130_9,
              includePricing: closure_130_4,
              pricingKey: storefrontPricingKey,
            };
            closure_131_1(closure_131_2[8]).dispatch(obj12);
            c5 = 0;
            const obj = closure_131_1(closure_131_2[8]);
          }
          c5 = 0;
          c7 = 3;
          const obj13 = { value, done: true };
          return obj13;
        }
        c7 = 3;
      }
    } catch (tmp46) {
      needsPricing = tmp46;
      if (tmp4 === c5) {
        c7 = tmp2;
        throw tmp46;
      } else {
        c6 = tmp;
      }
    }
  }
};
function getCollectionListKey(memo) {
  ({ applicationId, useShopOrdering } = memo);
  if (useShopOrdering === undefined) {
    useShopOrdering = true;
  }
  let flag = memo.includeUnpublishedProducts;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = memo.includeUnpublishedCollections;
  if (flag2 === undefined) {
    flag2 = false;
  }
  if (storefrontPricingKey === undefined) {
    storefrontPricingKey = getStorefrontNativeStoreQuery.getStorefrontPricingKey();
  }
  return "" + applicationId + ":" + useShopOrdering + ":" + flag + ":" + flag2 + ":" + storefrontPricingKey;
}
function getCollectionPageKey(includeUnpublishedProducts) {
  if (storefrontPricingKey === undefined) {
    storefrontPricingKey = getStorefrontNativeStoreQuery.getStorefrontPricingKey();
  }
  ({ applicationId, useShopOrdering } = includeUnpublishedProducts);
  if (useShopOrdering === undefined) {
    useShopOrdering = true;
  }
  let flag = includeUnpublishedProducts.includeUnpublishedProducts;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = includeUnpublishedProducts.includeUnpublishedCollections;
  if (flag2 === undefined) {
    flag2 = false;
  }
  if (storefrontPricingKey === undefined) {
    storefrontPricingKey = getStorefrontNativeStoreQuery.getStorefrontPricingKey();
  }
  return (
    "" +
    "" +
    applicationId +
    ":" +
    useShopOrdering +
    ":" +
    flag +
    ":" +
    flag2 +
    ":" +
    storefrontPricingKey +
    ":" +
    includeUnpublishedProducts.offset +
    ":" +
    includeUnpublishedProducts.limit
  );
}
let closure_13 = async function _maybeFetchCollectionsForApplicationPage(arg0) {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c7 = 2;
      if (0 === c6) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          closure_3 = tmp3;
          closure_2 = tmp7;
          closure_130_1 = undefined;
          closure_130_0 = closure_0;
          let obj9 = closure_1;
          if (closure_1 === undefined) {
            obj9 = {};
          }
          let flag = obj9.retryAfterError;
          if (flag === undefined) {
            flag = false;
          }
          closure_130_1 = flag;
          let applicationId;
          let offset;
          let limit;
          let useShopOrdering;
          closure_130_6 = undefined;
          closure_130_7 = undefined;
          closure_130_8 = undefined;
          closure_130_9 = undefined;
          closure_130_10 = undefined;
          let ignoreCache;
          closure_130_12 = undefined;
          let storefrontNativeStoreQuery;
          let storefrontPricingKey;
          closure_130_15 = undefined;
          closure_130_16 = undefined;
          let collectionPageFetchState;
          let collectionPageFetchedAt;
          closure_130_19 = undefined;
          closure_130_20 = undefined;
          c6 = 1;
          c7 = 1;
          return { value: "format", done: true };
        }
      } else {
        if (1 === tmp7) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj10 = { value, done: true };
            return obj10;
          } else {
            applicationId = closure_130_0.applicationId;
            offset = closure_130_0.offset;
            limit = closure_130_0.limit;
            useShopOrdering = closure_130_0.useShopOrdering;
            let tmp24 = undefined === useShopOrdering;
            if (!tmp24) {
              tmp24 = useShopOrdering;
            }
            closure_130_6 = tmp24;
            closure_130_7 = closure_130_0.includeUnpublishedProducts;
            let tmp28 = undefined !== closure_130_7;
            if (tmp28) {
              tmp28 = closure_130_7;
            }
            closure_130_8 = tmp28;
            closure_130_9 = closure_130_0.includeUnpublishedCollections;
            let tmp33 = undefined !== closure_130_9;
            if (tmp33) {
              tmp33 = closure_130_9;
            }
            closure_130_10 = tmp33;
            ignoreCache = closure_130_0.ignoreCache;
            let tmp38 = undefined !== ignoreCache;
            if (tmp38) {
              tmp38 = ignoreCache;
            }
            closure_130_12 = tmp38;
            const _Boolean = Boolean;
            if (Boolean(applicationId)) {
              storefrontNativeStoreQuery = closure_131_0(closure_131_2[5]).getStorefrontNativeStoreQuery();
              const obj4 = closure_131_0(closure_131_2[5]);
              storefrontPricingKey = closure_131_0(closure_131_2[5]).getStorefrontPricingKey(
                storefrontNativeStoreQuery,
              );
              closure_130_15 = closure_131_12(closure_130_0, storefrontPricingKey);
              closure_130_16 = closure_131_11(closure_130_0, storefrontPricingKey);
              collectionPageFetchState = closure_131_5.getCollectionPageFetchState(closure_130_15);
              if ("loading" !== collectionPageFetchState) {
                collectionPageFetchedAt = closure_131_5.getCollectionPageFetchedAt(closure_130_15);
                if (!closure_130_12) {
                  if (null != collectionPageFetchedAt) {
                    if (!closure_130_1) {
                      if ("error" === collectionPageFetchState) {
                        let TWELVE_HOURS_MS = closure_131_0(closure_131_2[7]).ERROR_STALE_THRESHOLD_MS;
                      } else {
                        TWELVE_HOURS_MS = closure_131_0(closure_131_2[7]).TWELVE_HOURS_MS;
                      }
                      closure_130_19 = TWELVE_HOURS_MS;
                      const _Date = Date;
                      if (Date.now() - collectionPageFetchedAt <= closure_130_19) {
                        c7 = 3;
                        return { value: "IconComponent", done: "IconComponent" };
                      }
                    }
                  }
                }
                c5 = 1;
                const obj11 = { type: "STOREFRONT_COLLECTIONS_FOR_APPLICATION_PAGE_FETCH", pageKey: closure_130_15 };
                closure_131_1(closure_131_2[8]).dispatch(obj11);
                const obj6 = closure_131_1(closure_131_2[8]);
                const request = {
                  url: closure_131_7.STOREFRONT_COLLECTIONS_FOR_APPLICATION,
                  query: null,
                  rejectWithError: true,
                };
                const obj12 = {};
                const merged = Object.assign(storefrontNativeStoreQuery);
                obj12.application_id = applicationId;
                obj12.use_shop_ordering = closure_130_6;
                obj12.offset = offset;
                obj12.limit = limit;
                obj12.include_pricing = true;
                obj12.locale = closure_131_4.locale;
                obj12.with_bundled_skus = true;
                obj12.include_google_sku_ids = true;
                obj12.include_unpublished_products = closure_130_8;
                obj12.include_unpublished_collections = closure_130_10;
                obj12.ignore_cache = closure_130_12;
                request.query = obj12;
                c6 = 3;
                c7 = 1;
                const obj13 = {
                  value: closure_131_0(closure_131_2[6]).httpGetWithCountryCodeQuery(request),
                  done: false,
                };
                return obj13;
              }
              const obj5 = closure_131_0(closure_131_2[5]);
            }
          }
        } else {
          if (2 === tmp7) {
            c5 = 0;
            closure_130_21 = closure_4;
            const obj14 = {
              type: "STOREFRONT_COLLECTIONS_FOR_APPLICATION_PAGE_FETCH_FAILURE",
              pageKey: closure_130_15,
              apiError: null,
            };
            const tmp20 = new closure_131_1(closure_131_2[9])(closure_130_21);
            obj14.apiError = tmp20;
            closure_131_1(closure_131_2[8]).dispatch(obj14);
            const obj2 = closure_131_1(closure_131_2[8]);
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 !== 2) {
            closure_130_20 = value;
            const obj15 = {
              type: "STOREFRONT_COLLECTIONS_FOR_APPLICATION_PAGE_FETCH_SUCCESS",
              pageKey: closure_130_15,
              listKey: closure_130_16,
              applicationId,
              collections: null,
              total: null,
              pricingKey: null,
            };
            const collections = closure_130_20.body.collections;
            obj15.collections = collections.map(closure_131_6.fromServer);
            obj15.total = closure_130_20.body.total;
            obj15.pricingKey = storefrontPricingKey;
            closure_131_1(closure_131_2[8]).dispatch(obj15);
            c5 = 0;
            const obj16 = closure_131_1(closure_131_2[8]);
          }
          c5 = 0;
          c7 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c7 = 3;
      }
    } catch (tmp96) {
      closure_4 = tmp96;
      if (tmp4 === c5) {
        c7 = tmp2;
        throw tmp96;
      } else {
        c6 = tmp;
      }
    }
  }
};
function getCollectionsAfterKey(includeUnpublishedCollections) {
  ({ applicationId, anchorCollectionId, limit, includeUnpublishedProducts } = includeUnpublishedCollections);
  if (includeUnpublishedProducts === undefined) {
    includeUnpublishedProducts = false;
  }
  let flag = includeUnpublishedCollections.includeUnpublishedCollections;
  if (flag === undefined) {
    flag = false;
  }
  return (
    "" + applicationId + ":after:" + anchorCollectionId + ":" + limit + ":" + includeUnpublishedProducts + ":" + flag
  );
}
let closure_15 = async function _maybeFetchCollectionsAfter(arg0) {
  let limit = arg0;
  c5 = 0;
  c6 = 0;
  c4 = 0;
  return (async (arg0) => {
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_2 = tmp3;
            closure_1 = tmp7;
            closure_129_0 = undefined;
            closure_129_1 = undefined;
            ({ applicationId, anchorCollectionId, includeUnpublishedProducts } = limit);
            let tmp31 = undefined !== includeUnpublishedProducts;
            if (tmp31) {
              tmp31 = includeUnpublishedProducts;
            }
            const includeUnpublishedCollections = limit.includeUnpublishedCollections;
            let tmp32 = undefined !== includeUnpublishedCollections;
            if (tmp32) {
              tmp32 = includeUnpublishedCollections;
            }
            const ignoreCache = limit.ignoreCache;
            let tmp33 = undefined !== ignoreCache;
            if (tmp33) {
              tmp33 = ignoreCache;
            }
            const _Boolean = Boolean;
            if (Boolean(applicationId)) {
              const _Boolean2 = Boolean;
              if (Boolean(anchorCollectionId)) {
                const tmp35 = getCollectionsAfterKey(limit);
                closure_129_0 = tmp35;
                collectionsAfterFetchState = collectionsAfterFetchState.getCollectionsAfterFetchState(tmp35);
                if ("loading" !== collectionsAfterFetchState) {
                  const collectionsAfterFetchedAt = obj6.getCollectionsAfterFetchedAt(tmp35);
                  if (!tmp33) {
                    if (null != collectionsAfterFetchedAt) {
                      if ("error" === collectionsAfterFetchState) {
                        let TWELVE_HOURS_MS = StorefrontCacheUtils.ERROR_STALE_THRESHOLD_MS;
                      } else {
                        TWELVE_HOURS_MS = StorefrontCacheUtils.TWELVE_HOURS_MS;
                      }
                      const _Date = Date;
                      if (Date.now() - collectionsAfterFetchedAt <= TWELVE_HOURS_MS) {
                        c6 = 3;
                        return { value: "IconComponent", done: "IconComponent" };
                      }
                    }
                  }
                  c4 = 1;
                  const obj5 = { type: "STOREFRONT_COLLECTIONS_AFTER_FETCH", requestKey: tmp35 };
                  DispatcherDefault.dispatch(obj5);
                  const request = {
                    url: constants.STOREFRONT_COLLECTIONS_FOR_APPLICATION,
                    query: null,
                    rejectWithError: true,
                  };
                  const obj8 = {
                    application_id: applicationId,
                    use_shop_ordering: true,
                    anchor_collection_id: anchorCollectionId,
                    limit: limit.limit,
                    include_products: false,
                    include_pricing: false,
                    include_google_sku_ids: false,
                    locale: locale.locale,
                    include_unpublished_products: tmp31,
                    include_unpublished_collections: tmp32,
                    ignore_cache: tmp33,
                  };
                  request.query = obj8;
                  c5 = 2;
                  c6 = 1;
                  const obj10 = { value: StoreUtils.httpGetWithCountryCodeQuery(request), done: false };
                  return obj10;
                }
                obj6 = collectionsAfterFetchState;
              }
            }
          }
        } else {
          if (1 === tmp7) {
            c4 = 0;
            closure_129_2 = closure_3;
            const obj11 = {
              type: "STOREFRONT_COLLECTIONS_AFTER_FETCH_FAILURE",
              requestKey: closure_129_0,
              apiError: null,
            };
            const tmp28 = new closure_130_1(closure_130_2[9])(closure_129_2);
            obj11.apiError = tmp28;
            closure_130_1(closure_130_2[8]).dispatch(obj11);
            const obj4 = closure_130_1(closure_130_2[8]);
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 !== 2) {
            closure_129_1 = value;
            const obj12 = {
              type: "STOREFRONT_COLLECTIONS_AFTER_FETCH_SUCCESS",
              requestKey: closure_129_0,
              collections: null,
            };
            const collections = closure_129_1.body.collections;
            obj12.collections = collections.map(closure_130_6.fromServer);
            closure_130_1(closure_130_2[8]).dispatch(obj12);
            c4 = 0;
            const obj = closure_130_1(closure_130_2[8]);
          }
          c4 = 0;
          c6 = 3;
          const obj13 = { value, done: true };
          return obj13;
        }
        c6 = 3;
      } catch (tmp49) {
        closure_3 = tmp49;
        if (tmp4 === c4) {
          c6 = tmp2;
          throw tmp49;
        } else {
          c5 = tmp;
        }
      }
    }
  })();
};
let closure_16 = async function _maybeFetchCollectionsForApplication(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c6 = 2;
      if (0 === c5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_2 = tmp3;
          closure_1 = tmp7;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          closure_129_2 = undefined;
          closure_129_3 = undefined;
          closure_129_4 = undefined;
          closure_129_5 = undefined;
          ({ applicationId: closure_129_0, includeUnpublishedProducts } = _require);
          if (includeUnpublishedProducts === undefined) {
            includeUnpublishedProducts = false;
          }
          closure_129_1 = includeUnpublishedProducts;
          let flag = _require.includeUnpublishedCollections;
          if (flag === undefined) {
            flag = false;
          }
          closure_129_2 = flag;
          let flag2 = _require.ignoreCache;
          if (flag2 === undefined) {
            flag2 = false;
          }
          closure_129_3 = flag2;
          ({ skuTypes: closure_129_4, includePricing } = _require);
          if (includePricing === undefined) {
            includePricing = false;
          }
          closure_129_5 = includePricing;
          let fetchStateForApplication;
          let fetchedAtForApplication;
          closure_129_8 = undefined;
          let fetchParamsForApplication;
          closure_129_10 = undefined;
          c5 = 1;
          c6 = 1;
          return { value: "format", done: true };
        }
      } else {
        if (1 === tmp7) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            const _Boolean = Boolean;
            if (Boolean(closure_129_0)) {
              fetchStateForApplication = closure_130_5.getFetchStateForApplication(closure_129_0);
              if ("loading" !== fetchStateForApplication) {
                fetchedAtForApplication = closure_130_5.getFetchedAtForApplication(closure_129_0);
                if (null != fetchedAtForApplication) {
                  if ("error" === fetchStateForApplication) {
                    let TWELVE_HOURS_MS = closure_130_0(closure_130_2[7]).ERROR_STALE_THRESHOLD_MS;
                  } else {
                    TWELVE_HOURS_MS = closure_130_0(closure_130_2[7]).TWELVE_HOURS_MS;
                  }
                  closure_129_8 = TWELVE_HOURS_MS;
                  const _Date = Date;
                  if (Date.now() - fetchedAtForApplication <= closure_129_8) {
                    fetchParamsForApplication = closure_130_5.getFetchParamsForApplication(closure_129_0);
                    if ("error" !== fetchStateForApplication) {
                      if (null != fetchParamsForApplication) {
                        const obj7 = { includePricing: closure_129_5, skuTypes: closure_129_4 };
                      }
                    }
                    c6 = 3;
                    return { value: "IconComponent", done: "IconComponent" };
                  }
                }
                c4 = 1;
                const obj8 = { type: "STOREFRONT_COLLECTIONS_FOR_APPLICATION_FETCH", applicationId: closure_129_0 };
                closure_130_1(closure_130_2[8]).dispatch(obj8);
                const obj5 = closure_130_1(closure_130_2[8]);
                let httpGetWithCountryCodeQuery = closure_130_0(closure_130_2[6]).httpGetWithCountryCodeQuery;
                const request = {
                  url: closure_130_7.STOREFRONT_COLLECTIONS_FOR_APPLICATION,
                  query: null,
                  rejectWithError: true,
                };
                const obj9 = {
                  application_id: closure_129_0,
                  locale: closure_130_4.locale,
                  with_bundled_skus: true,
                  include_google_sku_ids: true,
                  include_unpublished_products: closure_129_1,
                  include_unpublished_collections: closure_129_2,
                  ignore_cache: closure_129_3,
                };
                if (null != closure_129_4) {
                  const obj10 = { sku_types: closure_129_4 };
                  let obj11 = obj10;
                } else {
                  obj11 = {};
                }
                const merged = Object.assign(obj11);
                if (closure_129_5) {
                  let obj12 = { include_pricing: true };
                } else {
                  obj12 = {};
                }
                const merged1 = Object.assign(obj12);
                request.query = obj9;
                httpGetWithCountryCodeQuery = httpGetWithCountryCodeQuery(request);
                c5 = 3;
                c6 = 1;
                const tmp59 = closure_130_0(closure_130_2[6]);
              }
            }
          }
        } else {
          if (2 === tmp7) {
            c4 = 0;
            closure_129_11 = closure_3;
            const obj13 = {
              type: "STOREFRONT_COLLECTIONS_FOR_APPLICATION_FETCH_FAILURE",
              applicationId: closure_129_0,
              apiError: null,
            };
            const tmp20 = new closure_130_1(closure_130_2[9])(closure_129_11);
            obj13.apiError = tmp20;
            closure_130_1(closure_130_2[8]).dispatch(obj13);
            const obj2 = closure_130_1(closure_130_2[8]);
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 !== 2) {
            closure_129_10 = value;
            const obj14 = {
              type: "STOREFRONT_COLLECTIONS_FOR_APPLICATION_FETCH_SUCCESS",
              applicationId: closure_129_0,
              collections: null,
              includePricing: null,
              skuTypes: null,
            };
            const collections = closure_129_10.body.collections;
            obj14.collections = collections.map(closure_130_6.fromServer);
            obj14.includePricing = closure_129_5;
            obj14.skuTypes = closure_129_4;
            closure_130_1(closure_130_2[8]).dispatch(obj14);
            c4 = 0;
            const obj15 = closure_130_1(closure_130_2[8]);
          }
          c4 = 0;
          c6 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c6 = 3;
      }
    } catch (tmp77) {
      closure_3 = tmp77;
      if (tmp4 === c4) {
        c6 = tmp2;
        throw tmp77;
      } else {
        c5 = tmp;
      }
    }
  }
};
const Endpoints = fn(1071).Endpoints;
const size = fn(2);
const result = size.fileFinishedImporting("modules/storefront/StorefrontCollectionActionCreators.tsx");

export { fetchCollectionsWithProducts };
export function maybeFetchCollectionsWithProducts() {
  const self = this;
  const apply = closure_10.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export { getCollectionListKey };
export { getCollectionPageKey };
export function maybeFetchCollectionsForApplicationPage() {
  const self = this;
  const apply = closure_13.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export { getCollectionsAfterKey };
export function maybeFetchCollectionsAfter() {
  const self = this;
  const apply = closure_15.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function maybeFetchCollectionsForApplication() {
  const self = this;
  const apply = closure_16.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
