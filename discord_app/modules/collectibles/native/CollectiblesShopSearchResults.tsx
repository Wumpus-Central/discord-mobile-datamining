// discord_app/modules/collectibles/native/CollectiblesShopSearchResults.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import useSafeAreaInsetsDefault from "../../safe_area/useSafeAreaInsets.native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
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
const data = apply.chunk(apply.range(fn(18249).COLLECTIBLES_SHOP_SEARCH_PAGE_SIZE), 3);
const createStyles = fn(5315);
let closure_11 = createStyles.createStyles((paddingBottom) => {
  const obj = {
    container: { flex: 1 },
    gridContent: { paddingTop: nativeDefault.space.PX_16, paddingHorizontal: PX_24, paddingBottom },
    row: { flexDirection: "row", gap: PX_12, marginBottom: PX_12 },
    skeletonTile: null,
    status: null,
    statusImage: null,
    statusText: null,
  };
  const obj2 = { paddingTop: nativeDefault.space.PX_16, paddingHorizontal: PX_24, paddingBottom };
  const obj3 = { flexDirection: "row", gap: PX_12, marginBottom: PX_12 };
  obj.skeletonTile = { borderRadius: nativeDefault.radii.lg };
  const obj4 = { borderRadius: nativeDefault.radii.lg };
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
function StatusMessage(arg0) {
  ({ imageUrl, title, description } = arg0);
  const tmp = closure_11(useSafeAreaInsetsDefault().bottom);
  const obj = { style: tmp.status, children: null };
  items = [
    timestampProducer(FastImageDefault, {
      source: { uri: imageUrl },
      style: tmp.statusImage,
      resizeMode: "contain",
      accessible: false,
    }),
    timestampProducer(Text_Text.Heading, {
      variant: "heading-lg/semibold",
      color: "text-strong",
      style: tmp.statusText,
      children: title,
    }),
    timestampProducer(Text_Text.Text, {
      variant: "body-md/medium",
      color: "text-muted",
      style: tmp.statusText,
      children: description,
    }),
  ];
  obj.children = items;
  return metroImportDefault(View, obj);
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
  const tmp2 = closure_11(rounded(products[8])().bottom + rounded(products[4]).space.PX_16);
  const tmp3 = _slicedToArray(noop.useState(0), 2);
  _require = tmp3[1];
  rounded = Math.floor((tmp3[0] - 2 * PX_24 - 2 * PX_12) / 3);
  const pageState = require("usePageState").usePageState((skus) => skus.skus);
  const obj = require("usePageState");
  const pageState1 = require("usePageState").usePageState(
    (resultsRequestId) =>
      null != resultsRequestId.resultsRequestId &&
      resultsRequestId.resultsRequestId === resultsRequestId.latestRequestId,
  );
  const obj2 = require("usePageState");
  const pageState2 = require("usePageState").usePageState((isFetchingResults) => isFetchingResults.isFetchingResults);
  const obj3 = require("usePageState");
  const pageState3 = require("usePageState").usePageState(
    (searchErrorReason) => null != searchErrorReason.searchErrorReason,
  );
  const obj4 = require("usePageState");
  const collectiblesShopSearchProducts = require("useCollectiblesShopSearchProducts").useCollectiblesShopSearchProducts(
    pageState,
  );
  products = collectiblesShopSearchProducts.products;
  const obj5 = require("useCollectiblesShopSearchProducts");
  const collectiblesShopSearchResultsStatus =
    require("CollectiblesShopSearchResultsStatus").getCollectiblesShopSearchResultsStatus({
      hasResponse: pageState1,
      isFetchingResults: pageState2,
      hasError: pageState3,
      productCount: products.length,
      isLoadingProducts: collectiblesShopSearchProducts.isLoadingProducts,
    });
  items = [products];
  const memo = noop.useMemo(() => apply.chunk(products, 3), items);
  const items1 = [rounded];
  const callback = noop.useCallback((nativeEvent) => {
    closure_0(nativeEvent.nativeEvent.layout.width);
  }, []);
  [][0] = rounded;
  const callback1 = noop.useCallback(
    (products) =>
      timestampProducer(ResultRow, { products: products.item, rowIndex: products.index, tileSize: rounded }),
    items1,
  );
  const obj8 = { style: tmp2.container, onLayout: callback, children: null };
  let tmp16Result = null;
  if (rounded > 0) {
    if (tmp5(tmp[15]).CollectiblesShopSearchResultsStatus.LOADING === collectiblesShopSearchResultsStatus) {
      const obj9 = {
        accessibilityLabel: null,
        data: null,
        keyExtractor: null,
        renderItem: null,
        contentContainerStyle: null,
        scrollEnabled: false,
      };
      const intl5 = tmp5(tmp[17]).intl;
      obj9.accessibilityLabel = intl5.string(tmp5(tmp[17]).t.ZTNur7);
      obj9.data = data;
      obj9.keyExtractor = getSkeletonRowKey;
      obj9.renderItem = tmp15;
      obj9.contentContainerStyle = tmp2.gridContent;
      tmp16Result = closure_6(tmp5(tmp[16]).FlashList, obj9);
    } else if (tmp5(tmp[15]).CollectiblesShopSearchResultsStatus.ERROR === collectiblesShopSearchResultsStatus) {
      const obj10 = {
        imageUrl:
          "https://cdn.discordapp.com/assets/content/ca0857da281051f734229e1994112aaa95b21d6f7fce7a1e509357d94c58a949.png",
        title: null,
        description: null,
      };
      const intl3 = tmp5(tmp[17]).intl;
      obj10.title = intl3.string(tmp5(tmp[17]).t["p8+qtU"]);
      const intl4 = tmp5(tmp[17]).intl;
      obj10.description = intl4.string(tmp5(tmp[17]).t.UEiyvs);
      tmp16Result = closure_6(StatusMessage, obj10);
    } else if (tmp5(tmp[15]).CollectiblesShopSearchResultsStatus.NO_RESULTS === collectiblesShopSearchResultsStatus) {
      const obj11 = {
        imageUrl:
          "https://cdn.discordapp.com/assets/content/a72233587aaf964fc327663677974641a235719ad6445da58f931094cb799f66.png",
        title: null,
        description: null,
      };
      const intl = tmp5(tmp[17]).intl;
      obj11.title = intl.string(tmp5(tmp[17]).t.oezC3x);
      const intl2 = tmp5(tmp[17]).intl;
      obj11.description = intl2.string(tmp5(tmp[17]).t["Tc/Ndl"]);
      tmp16Result = closure_6(StatusMessage, obj11);
    } else if (tmp5(tmp[15]).CollectiblesShopSearchResultsStatus.RESULTS === collectiblesShopSearchResultsStatus) {
      const obj12 = {
        accessibilityRole: "list",
        accessibilityLabel: null,
        data: null,
        keyExtractor: null,
        renderItem: null,
        contentContainerStyle: null,
        keyboardDismissMode: "on-drag",
        keyboardShouldPersistTaps: "handled",
        showsVerticalScrollIndicator: false,
      };
      const intl6 = tmp5(tmp[17]).intl;
      obj12.accessibilityLabel = intl6.string(tmp5(tmp[17]).t.arz34K);
      obj12.data = memo;
      obj12.keyExtractor = getRowKey;
      obj12.renderItem = callback1;
      obj12.contentContainerStyle = tmp2.gridContent;
      tmp16Result = closure_6(tmp5(tmp[16]).FlashList, obj12);
    }
  }
  obj8.children = tmp16Result;
  return closure_6(View, obj8);
}
