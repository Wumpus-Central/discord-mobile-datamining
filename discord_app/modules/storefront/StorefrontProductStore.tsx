// discord_app/modules/storefront/StorefrontProductStore.tsx
import initializeDefault from "../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import GenericIAPStore from "../billing/native/GenericIAPStore.tsx";

require = fn;
function handleNativeStorefront() {}
const dependencyMap = {};
const dependencyMap2 = {};
const Store = initializeDefault.Store;
class StorefrontProductStore extends Store {}
const prototype = StorefrontProductStore.prototype;
prototype["initialize"] = function initialize() {
  const _default = GenericIAPStore.default;
  if (null != _default) {
    const self = this;
    this.waitFor(_default);
  }
};
prototype["getFetchState"] = function getFetchState(arg0) {
  let tmp;
  if (null != arg0) {
    state = undefined;
    if (dependencyMap[arg0] != null) {
      state = tmp3.state;
    }
    tmp = state;
  }
  return tmp;
};
prototype["getFetchStateForSku"] = function getFetchStateForSku(item10006) {
  let tmp;
  if (null != item10006) {
    state = undefined;
    if (dependencyMap2[item10006] != null) {
      state = tmp3.state;
    }
    tmp = state;
  }
  return tmp;
};
prototype["getFetchedAt"] = function getFetchedAt(arg0) {
  let tmp;
  if (null != arg0) {
    let fetchedAt;
    if (dependencyMap[arg0] != null) {
      fetchedAt = tmp3.fetchedAt;
    }
    tmp = fetchedAt;
  }
  return tmp;
};
prototype["getFetchedAtForSku"] = function getFetchedAtForSku(item) {
  let tmp;
  if (null != item) {
    let fetchedAt;
    if (dependencyMap2[item] != null) {
      fetchedAt = tmp3.fetchedAt;
    }
    tmp = fetchedAt;
  }
  return tmp;
};
prototype["getFetchError"] = function getFetchError(arg0) {
  let tmp;
  if (null != arg0) {
    let fetchError;
    if (dependencyMap[arg0] != null) {
      fetchError = tmp3.fetchError;
    }
    tmp = fetchError;
  }
  return tmp;
};
prototype["getFetchErrorForSku"] = function getFetchErrorForSku(arg0) {
  let tmp;
  if (null != arg0) {
    let fetchError;
    if (dependencyMap2[arg0] != null) {
      fetchError = tmp3.fetchError;
    }
    tmp = fetchError;
  }
  return tmp;
};
prototype["getProduct"] = function getProduct(arg0) {
  let tmp = null;
  if (null != arg0) {
    tmp = dependencyMap[arg0];
  }
  let product = null;
  if (null != tmp) {
    state = undefined;
    if (tmp != null) {
      state = tmp.state;
    }
    product = null;
    if ("error" !== state) {
      product = null;
      if (null != tmp.product) {
        product = tmp.product;
      }
    }
  }
  return product;
};
prototype["getPricingKeyForSku"] = function getPricingKeyForSku(item) {
  let tmp = null;
  if (null != item) {
    tmp = dependencyMap2[item];
  }
  state = undefined;
  if (tmp != null) {
    state = tmp.state;
  }
  let pricingKey;
  if ("success" === state) {
    pricingKey = tmp.pricingKey;
  }
  return pricingKey;
};
prototype["getNativeStorefrontCountry"] = function getNativeStorefrontCountry() {
  const _default = GenericIAPStore.default;
  let country;
  if (_default != null) {
    const storeFront = _default.getStoreFront();
    if (storeFront != null) {
      country = storeFront.country;
    }
  }
  let tmp3 = null;
  if (null != country) {
    tmp3 = null;
    if ("" !== country) {
      tmp3 = country;
    }
  }
  return tmp3;
};
prototype["getProductsForSku"] = function getProductsForSku(nextResult) {
  let tmp;
  if (null != nextResult) {
    let products;
    if (dependencyMap2[nextResult] != null) {
      products = tmp3.products;
    }
    tmp = products;
  }
  return tmp;
};
prototype["hasPricingCoverage"] = function hasPricingCoverage(arg0) {
  let tmp = null != arg0;
  if (tmp) {
    let includePricing;
    if (dependencyMap[arg0] != null) {
      includePricing = tmp3.includePricing;
    }
    tmp = includePricing;
  }
  return true === tmp;
};
StorefrontProductStore.displayName = "StorefrontProductStore";
const storefrontProductStore = new StorefrontProductStore(DispatcherDefault, {
  STOREFRONT_PRODUCTS_WITH_SKUS_FETCH: function handleProductsWithSkusFetch(productIds) {
    productIds = productIds.productIds;
    const item = productIds.forEach((item) => {
      let product;
      if (dependencyMap[item] != null) {
        product = tmp2.product;
      }
      dependencyMap[item] = { state: "loading", product, includePricing: true };
    });
  },
  STOREFRONT_PRODUCTS_WITH_SKUS_FETCH_SUCCESS: function handleProductsWithSkusFetchSuccess(arg0) {
    ({ productIds, products } = arg0);
    const fetchedAt = Date.now();
    set = new Set();
    const item = products.forEach((id) => {
      set.add(id.id);
      closure_2[id.id] = { state: "success", product: id, fetchedAt, includePricing: true };
    });
    const item1 = productIds.forEach((item) => {
      if (!set.has(item)) {
        delete tmp[tmp2];
      }
    });
  },
  STOREFRONT_PRODUCTS_WITH_SKUS_FETCH_FAILURE: function handleProductsWithSkusFetchFailure(arg0) {
    ({ productIds, apiError: require } = arg0);
    const fetchedAt = Date.now();
    const item = productIds.forEach((item) => {
      closure_2[item] = { state: "error", fetchedAt, fetchError };
    });
  },
  STOREFRONT_PRODUCTS_BY_SKU_IDS_FETCH: function handleProductsBySkuIdsFetch(skuIds) {
    skuIds = skuIds.skuIds;
    const item = skuIds.forEach((item) => {
      let products;
      if (dependencyMap2[item] != null) {
        products = tmp2.products;
      }
      dependencyMap2[item] = { state: "loading", products };
    });
  },
  STOREFRONT_PRODUCTS_BY_SKU_IDS_FETCH_SUCCESS: function handleProductsBySkuIdsFetchSuccess(arg0) {
    ({ skuIds, products, pricingKey } = arg0);
    if (pricingKey === undefined) {
      pricingKey = "";
    }
    const fetchedAt = Date.now();
    const reduced = products.reduce((acc, skuIds) => {
      closure_1 = skuIds;
      skuIds = skuIds.skuIds;
      const item = skuIds.forEach((item) => {
        if (null == acc[item]) {
          items = [closure_1];
          acc[item] = items;
        } else {
          acc[item].push(closure_1);
        }
      });
      return acc;
    }, {});
    set = new Set(skuIds);
    const entries = Object.entries(reduced);
    let item = entries.forEach((item) => {
      [tmp, tmp2] = item;
      state = undefined;
      if (set[tmp] != null) {
        state = tmp3.state;
      }
      let tmp5 = set.has(tmp) || null == state;
      if (!tmp5) {
        tmp5 = "error" === state;
      }
      if (tmp5) {
        const obj = { state: "success", products: tmp2, fetchedAt, pricingKey };
        set[tmp] = obj;
      }
    });
    const item1 = skuIds.forEach((item) => {
      if (null == reduced[item]) {
        delete tmp[tmp2];
      }
    });
    const item2 = products.forEach((product) => {
      closure_2[product.id] = { state: "success", product, fetchedAt, includePricing: true };
    });
  },
  STOREFRONT_PRODUCTS_BY_SKU_IDS_FETCH_FAILURE: function handleProductsBySkuIdsFetchFailure(arg0) {
    ({ skuIds, apiError: require } = arg0);
    const fetchedAt = Date.now();
    const item = skuIds.forEach((item) => {
      closure_3[item] = { state: "error", fetchedAt, fetchError };
    });
  },
  STOREFRONT_COLLECTIONS_WITH_PRODUCTS_FETCH_SUCCESS: function handleCollectionsWithProductsFetchSuccess(arg0) {
    ({ collections, includePricing: require, pricingKey } = arg0);
    if (pricingKey === undefined) {
      pricingKey = "";
    }
    closure_2 = Date.now();
    let item = collections.forEach((products) => {
      products = products.products;
      let item = products.forEach((id) => {
        includePricing = id;
        if (!includePricing) {
          state = undefined;
          if (tmp3 != null) {
            state = tmp3.state;
          }
          if ("success" === state) {
            if (tmp3.includePricing) {
              let obj = {};
              const merged = Object.assign(tmp3);
              obj.fetchedAt = fetchedAt;
              fetchedAt[id.id] = obj;
            }
            if (tmp2) {
              const skuIds = id.skuIds;
              const item = skuIds.forEach((item) => {
                const obj = { state: "success", products: null, fetchedAt, pricingKey };
                items = [closure_0];
                obj.products = items;
                dependencyMap2[item] = obj;
              });
            }
          }
        }
        fetchedAt[id.id] = { state: "success", product: id, fetchedAt, includePricing };
      });
    });
  },
  STOREFRONT_COLLECTIONS_FOR_APPLICATION_FETCH_SUCCESS: function handleCollectionsForApplicationFetchSuccess(arg0) {
    ({ collections, includePricing: require } = arg0);
    closure_1 = Date.now();
    let item = collections.forEach((products) => {
      products = products.products;
      const item = products.forEach((id) => {
        if (!includePricing) {
          state = undefined;
          if (tmp3 != null) {
            state = tmp3.state;
          }
          if ("success" === state) {
            if (tmp3.includePricing) {
              const obj = {};
              const merged = Object.assign(tmp3);
              obj.fetchedAt = fetchedAt;
              dependencyMap[id.id] = obj;
            }
          }
        }
        dependencyMap[id.id] = { state: "success", product: id, fetchedAt, includePricing };
      });
    });
  },
  STOREFRONT_COLLECTIONS_FOR_APPLICATION_PAGE_FETCH_SUCCESS: function handleCollectionsForApplicationPageFetchSuccess(
    arg0,
  ) {
    ({ collections, pricingKey } = arg0);
    if (pricingKey === undefined) {
      pricingKey = "";
    }
    closure_1 = Date.now();
    let item = collections.forEach((products) => {
      products = products.products;
      let item = products.forEach((product) => {
        closure_0 = product;
        closure_1_2[product.id] = { state: "success", product, fetchedAt, includePricing: true };
        const skuIds = product.skuIds;
        const item = skuIds.forEach((item) => {
          const obj = { state: "success", products: null, fetchedAt, pricingKey };
          items = [closure_0];
          obj.products = items;
          dependencyMap2[item] = obj;
        });
      });
    });
  },
  LOGOUT: function handleLogout() {
    closure_2 = {};
    closure_3 = {};
  },
  GENERIC_IAP_SET_STORE_FRONT: handleNativeStorefront,
  IAP_LOAD_GENERIC_PRODUCTS: handleNativeStorefront,
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/storefront/StorefrontProductStore.tsx");

export default storefrontProductStore;
