// discord_app/modules/collectibles/native/CollectiblesShopSearchResults.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import useSafeAreaInsetsDefault from "../../safe_area/useSafeAreaInsets.native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../design/components/Button/native/Button.native.tsx";
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import ActivityIndicator_ActivityIndicator from "../../../design/components/ActivityIndicator/native/ActivityIndicator.native.tsx";
import SkeletonCardDefault from "SkeletonCard.tsx";
import CollectiblesShopSearchResultTileDefault from "CollectiblesShopSearchResultTile.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import "apply";
import apply from "../../../../_runtime/00012_apply.js";

const require = globalThis.__r;

require = fn;
function getRowKey(arr) {
  const mapped = arr.map((skuId) => skuId.skuId);
  return mapped.join(",");
}
function getSkeletonRowKey(join) {
  return join.join(",");
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const PX_12 = nativeDefault.space.PX_12;
const PX_24 = nativeDefault.space.PX_24;
const data = apply.chunk(apply.range(fn(18541).COLLECTIBLES_SHOP_SEARCH_PAGE_SIZE), 3);
const createStyles = fn(5396);
let closure_11 = createStyles.createStyles((paddingBottom) => {
  const obj = {
    container: { flex: 1 },
    gridContent: { paddingTop: nativeDefault.space.PX_16, paddingHorizontal: PX_24, paddingBottom },
    row: { flexDirection: "row", gap: PX_12, marginBottom: PX_12 },
    skeletonTile: null,
    footer: null,
    status: null,
    statusImage: null,
    statusText: null,
  };
  const obj2 = { paddingTop: nativeDefault.space.PX_16, paddingHorizontal: PX_24, paddingBottom };
  const obj3 = { flexDirection: "row", gap: PX_12, marginBottom: PX_12 };
  obj.skeletonTile = { borderRadius: nativeDefault.radii.lg };
  const obj4 = { borderRadius: nativeDefault.radii.lg };
  obj.footer = { alignItems: "center", paddingVertical: nativeDefault.space.PX_16 };
  const obj5 = { alignItems: "center", paddingVertical: nativeDefault.space.PX_16 };
  obj.status = {
    flex: 1,
    alignItems: "center",
    gap: nativeDefault.space.PX_8,
    paddingTop: nativeDefault.space.PX_48,
    paddingHorizontal: PX_24,
    paddingBottom,
  };
  const size = { width: 160, height: 160, marginBottom: nativeDefault.space.PX_8 };
  obj.statusImage = size;
  obj.statusText = { textAlign: "center" };
  return obj;
});
function StatusMessage(onRetry) {
  onRetry = onRetry.onRetry;
  ({ imageUrl, title, description } = onRetry);
  const tmp2 = closure_11(useSafeAreaInsetsDefault().bottom);
  const obj = { style: tmp2.status, children: null };
  items = [
    timestampProducer(FastImageDefault, {
      source: { uri: imageUrl },
      style: tmp2.statusImage,
      resizeMode: "contain",
      accessible: false,
    }),
    timestampProducer(Text_Text.Heading, {
      variant: "heading-lg/semibold",
      color: "text-strong",
      style: tmp2.statusText,
      children: title,
    }),
    timestampProducer(Text_Text.Text, {
      variant: "body-md/medium",
      color: "text-muted",
      style: tmp2.statusText,
      children: description,
    }),
  ];
  let tmp5Result = null;
  if (null != onRetry) {
    const obj5 = { variant: "secondary", size: "sm", text: null, onPress: null };
    const intl = util.intl;
    obj5.text = intl.string(util.t["7NqTJn"]);
    obj5.onPress = onRetry;
    tmp5Result = timestampProducer(components_Button_Button.Button, obj5);
  }
  items[3] = tmp5Result;
  obj.children = items;
  return metroImportDefault(View, obj);
}
function ResultsFooter(arg0) {
  ({ isLoadingMore, hasLoadMoreError, onRetry } = arg0);
  const tmp = closure_11(0);
  if (hasLoadMoreError) {
    const obj2 = { style: tmp.footer, children: null };
    const obj3 = { variant: "secondary", size: "sm", text: null, onPress: null };
    const intl2 = util.intl;
    obj3.text = intl2.string(util.t["7NqTJn"]);
    obj3.onPress = onRetry;
    obj2.children = timestampProducer(components_Button_Button.Button, obj3);
    let tmp2 = timestampProducer(View, obj2);
  } else {
    tmp2 = null;
    if (isLoadingMore) {
      const obj = { style: tmp.footer, children: null };
      const obj4 = { accessibilityLabel: null };
      const intl = util.intl;
      obj4.accessibilityLabel = intl.string(util.t.ZTNur7);
      obj.children = timestampProducer(ActivityIndicator_ActivityIndicator.ActivityIndicator, obj4);
      tmp2 = timestampProducer(View, obj);
    }
  }
  return tmp2;
}
function ResultRow(arg0) {
  ({ products, rowIndex: require, tileSize: importDefault } = arg0);
  return closure_6(View, {
    style: closure_11(0).row,
    children: products.map((product, index) =>
      timestampProducer(
        CollectiblesShopSearchResultTileDefault,
        { product, size, position: 3 * _require + index },
        product.skuId,
      ),
    ),
  });
}
function SkeletonRow(arg0) {
  ({ slots, tileSize: require } = arg0);
  const tmp = closure_11(0);
  const skeletonTile = tmp;
  return closure_6(View, {
    style: tmp.row,
    children: slots.map((item) => {
      const size = { width: height, height, style: skeletonTile.skeletonTile };
      return timestampProducer(SkeletonCardDefault, size, item);
    }),
  });
}
let size = fn(2);
const result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesShopSearchResults.tsx");

export default function _default() {
  const tmp2 = closure_11(rounded(loadHiddenPage[8])().bottom + rounded(loadHiddenPage[4]).space.PX_16);
  const tmp3 = products(hasMorePages.useState(0), 2);
  _require = tmp3[1];
  rounded = Math.floor((tmp3[0] - 2 * PX_24 - 2 * PX_12) / 3);
  const pageState = require("usePageState").usePageState((skus) => skus.skus);
  const obj2 = require("usePageState");
  const pageState1 = require("usePageState").usePageState((hasMorePages) => hasMorePages.hasMorePages);
  const obj3 = require("usePageState");
  const pageState2 = require("usePageState").usePageState(
    (resultsRequestId) =>
      null != resultsRequestId.resultsRequestId &&
      resultsRequestId.resultsRequestId === resultsRequestId.latestRequestId,
  );
  const obj4 = require("usePageState");
  const pageState3 = require("usePageState").usePageState((isFetchingResults) => isFetchingResults.isFetchingResults);
  const obj5 = require("usePageState");
  const pageState4 = require("usePageState").usePageState(
    (searchErrorReason) => null != searchErrorReason.searchErrorReason,
  );
  const obj6 = require("usePageState");
  const collectiblesShopSearchPaging = require("useCollectiblesShopSearchPaging").useCollectiblesShopSearchPaging({
    firstPageSkus: pageState,
    firstPageHasMore: pageState1,
  });
  ({ skus, hasMorePages, isLoadingMore, hasLoadMoreError, loadHiddenPage } = collectiblesShopSearchPaging);
  ({ retryLoadMore, hasReachedHiddenPageLimit, loadMore } = collectiblesShopSearchPaging);
  const obj7 = require("useCollectiblesShopSearchPaging");
  const collectiblesShopSearchProducts = require("useCollectiblesShopSearchProducts").useCollectiblesShopSearchProducts(
    skus,
  );
  products = collectiblesShopSearchProducts.products;
  const isLoadingProducts = collectiblesShopSearchProducts.isLoadingProducts;
  let tmp12 = isLoadingProducts;
  if (isLoadingProducts) {
    tmp12 = skus.length <= pageState.length;
  }
  let tmp13 = pageState2;
  if (pageState2) {
    tmp13 = !pageState4;
  }
  if (tmp13) {
    tmp13 = !isLoadingProducts;
  }
  if (tmp13) {
    tmp13 = 0 === products.length;
  }
  if (tmp13) {
    tmp13 = hasMorePages;
  }
  hasMorePages = tmp13;
  let tmp14 = 0 === products.length && hasMorePages && !isLoadingMore && !isLoadingProducts;
  if (tmp14) {
    let tmp15 = hasLoadMoreError;
    if (!hasLoadMoreError) {
      tmp15 = hasReachedHiddenPageLimit;
    }
    tmp14 = tmp15;
  }
  let tmp16 = 0 === products.length && !tmp14;
  if (tmp16) {
    if (!hasMorePages) {
      hasMorePages = isLoadingMore;
    }
    if (!hasMorePages) {
      hasMorePages = isLoadingProducts;
    }
    tmp16 = hasMorePages;
  }
  const obj8 = require("useCollectiblesShopSearchProducts");
  const obj9 = {
    hasResponse: pageState2,
    isFetchingResults: pageState3,
    hasError: pageState4,
    productCount: products.length,
    isLoadingProducts: null,
  };
  if (!tmp12) {
    tmp12 = tmp16;
  }
  obj9.isLoadingProducts = tmp12;
  const collectiblesShopSearchResultsStatus =
    require("CollectiblesShopSearchResultsStatus").getCollectiblesShopSearchResultsStatus(obj9);
  items = [loadHiddenPage, tmp13];
  const effect = obj.useEffect(() => {
    if (hasMorePages) {
      loadHiddenPage();
    }
  }, items);
  const items1 = [products];
  const memo = obj.useMemo(() => apply.chunk(products, 3), items1);
  const items2 = [rounded];
  const callback = obj.useCallback((nativeEvent) => {
    closure_0(nativeEvent.nativeEvent.layout.width);
  }, []);
  [][0] = rounded;
  const callback1 = obj.useCallback(
    (products) =>
      timestampProducer(ResultRow, { products: products.item, rowIndex: products.index, tileSize: rounded }),
    items2,
  );
  const obj10 = { style: tmp2.container, onLayout: callback, children: null };
  let tmp23Result = null;
  if (rounded > 0) {
    if (tmp5(loadHiddenPage[19]).CollectiblesShopSearchResultsStatus.LOADING === collectiblesShopSearchResultsStatus) {
      const obj11 = {
        accessibilityLabel: null,
        data: null,
        keyExtractor: null,
        renderItem: null,
        contentContainerStyle: null,
        scrollEnabled: false,
      };
      const intl5 = tmp5(loadHiddenPage[12]).intl;
      obj11.accessibilityLabel = intl5.string(tmp5(loadHiddenPage[12]).t.ZTNur7);
      obj11.data = data;
      obj11.keyExtractor = getSkeletonRowKey;
      obj11.renderItem = tmp22;
      obj11.contentContainerStyle = tmp2.gridContent;
      tmp23Result = closure_6(tmp5(loadHiddenPage[20]).FlashList, obj11);
    } else if (
      tmp5(loadHiddenPage[19]).CollectiblesShopSearchResultsStatus.ERROR === collectiblesShopSearchResultsStatus
    ) {
      const obj12 = {
        imageUrl:
          "https://cdn.discordapp.com/assets/content/ca0857da281051f734229e1994112aaa95b21d6f7fce7a1e509357d94c58a949.png",
        title: null,
        description: null,
      };
      const intl3 = tmp5(loadHiddenPage[12]).intl;
      obj12.title = intl3.string(tmp5(loadHiddenPage[12]).t["p8+qtU"]);
      const intl4 = tmp5(loadHiddenPage[12]).intl;
      obj12.description = intl4.string(tmp5(loadHiddenPage[12]).t.UEiyvs);
      tmp23Result = closure_6(StatusMessage, obj12);
    } else if (
      tmp5(loadHiddenPage[19]).CollectiblesShopSearchResultsStatus.NO_RESULTS === collectiblesShopSearchResultsStatus
    ) {
      const obj13 = {
        imageUrl:
          "https://cdn.discordapp.com/assets/content/a72233587aaf964fc327663677974641a235719ad6445da58f931094cb799f66.png",
        title: null,
        description: null,
        onRetry: null,
      };
      const intl = tmp5(loadHiddenPage[12]).intl;
      obj13.title = intl.string(tmp5(loadHiddenPage[12]).t.oezC3x);
      const intl2 = tmp5(loadHiddenPage[12]).intl;
      obj13.description = intl2.string(tmp5(loadHiddenPage[12]).t["Tc/Ndl"]);
      let tmp27;
      if (tmp14) {
        tmp27 = retryLoadMore;
      }
      obj13.onRetry = tmp27;
      tmp23Result = closure_6(StatusMessage, obj13);
    } else if (
      tmp5(loadHiddenPage[19]).CollectiblesShopSearchResultsStatus.RESULTS === collectiblesShopSearchResultsStatus
    ) {
      const obj14 = {
        accessibilityRole: "list",
        accessibilityLabel: null,
        data: null,
        keyExtractor: null,
        renderItem: null,
        contentContainerStyle: null,
        keyboardDismissMode: "on-drag",
        keyboardShouldPersistTaps: "handled",
        showsVerticalScrollIndicator: false,
        onEndReached: null,
        onEndReachedThreshold: 0.5,
        ListFooterComponent: null,
      };
      const intl6 = tmp5(loadHiddenPage[12]).intl;
      obj14.accessibilityLabel = intl6.string(tmp5(loadHiddenPage[12]).t.arz34K);
      obj14.data = memo;
      obj14.keyExtractor = getRowKey;
      obj14.renderItem = callback1;
      obj14.contentContainerStyle = tmp2.gridContent;
      obj14.onEndReached = loadMore;
      if (!isLoadingMore) {
        isLoadingMore = isLoadingProducts;
      }
      const obj15 = { isLoadingMore, hasLoadMoreError, onRetry: retryLoadMore };
      obj14.ListFooterComponent = closure_6(ResultsFooter, obj15);
      tmp23Result = closure_6(tmp5(loadHiddenPage[20]).FlashList, obj14);
    }
  }
  obj10.children = tmp23Result;
  return closure_6(View, obj10);
}
