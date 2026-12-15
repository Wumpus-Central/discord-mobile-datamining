// discord_app/modules/collectibles/native/CollectiblesShopSearchResults.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import SkeletonCardDefault from "SkeletonCard.tsx";
import CollectiblesShopSearchResultTileDefault from "CollectiblesShopSearchResultTile.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import "apply";
import apply from "../../../../_runtime/00012_apply.js";

const require = globalThis.__r;

const require = fn;
function getRowKey(arr) {
  const mapped = arr.map((skuId) => skuId.skuId);
  return mapped.join(",");
}
function getSkeletonRowKey(join) {
  return join.join(",");
}
const View = fn(17).View;
const jsx = fn(21).jsx;
const PX_12 = nativeDefault.space.PX_12;
const PX_24 = nativeDefault.space.PX_24;
const data = apply.chunk(apply.range(fn(18202).COLLECTIBLES_SHOP_SEARCH_PAGE_SIZE), 3);
const createStyles = fn(5307);
let closure_10 = createStyles.createStyles((paddingBottom) => {
  const obj = {
    container: { flex: 1 },
    gridContent: { paddingTop: nativeDefault.space.PX_16, paddingHorizontal: PX_24, paddingBottom },
    row: { flexDirection: "row", gap: PX_12, marginBottom: PX_12 },
    skeletonTile: null,
  };
  const obj2 = { paddingTop: nativeDefault.space.PX_16, paddingHorizontal: PX_24, paddingBottom };
  const obj3 = { flexDirection: "row", gap: PX_12, marginBottom: PX_12 };
  obj.skeletonTile = { borderRadius: nativeDefault.radii.lg };
  return obj;
});
function ResultRow(arg0) {
  ({ products, rowIndex: require, tileSize: importDefault } = arg0);
  return (
    <View style={closure_10(0).row}>
      {products.map((product, index) =>
        jsx(CollectiblesShopSearchResultTileDefault, { product, size, position: 3 * _require + index }, product.skuId),
      )}
    </View>
  );
}
function SkeletonRow(arg0) {
  ({ slots, tileSize: require } = arg0);
  const tmp = closure_10(0);
  const skeletonTile = tmp;
  return (
    <View style={tmp.row}>
      {slots.map((item) => {
        const size = { width: height, height, style: skeletonTile.skeletonTile };
        return jsx(SkeletonCardDefault, { width: height, height, style: skeletonTile.skeletonTile }, item);
      })}
    </View>
  );
}
let size = fn(2);
const result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesShopSearchResults.tsx");

export default function _default() {
  let tmp = products;
  let gridContent = closure_10(rounded(products[10])().bottom + rounded(products[4]).space.PX_16);
  const tmp2 = _slicedToArray(noop.useState(0), 2);
  _require = tmp2[1];
  rounded = Math.floor((tmp2[0] - 2 * PX_24 - 2 * PX_12) / 3);
  const pageState = require("usePageState").usePageState((skus) => skus.skus);
  const obj2 = require("usePageState");
  const pageState1 = require("usePageState").usePageState(
    (resultsRequestId) =>
      null != resultsRequestId.resultsRequestId &&
      resultsRequestId.resultsRequestId === resultsRequestId.latestRequestId,
  );
  const obj3 = require("usePageState");
  const pageState2 = require("usePageState").usePageState((isFetchingResults) => isFetchingResults.isFetchingResults);
  const obj4 = require("usePageState");
  const collectiblesShopSearchProducts = require("useCollectiblesShopSearchProducts").useCollectiblesShopSearchProducts(
    pageState,
  );
  products = collectiblesShopSearchProducts.products;
  let isLoadingProducts = !pageState1;
  if (pageState1) {
    isLoadingProducts = pageState2;
  }
  if (!isLoadingProducts) {
    isLoadingProducts = collectiblesShopSearchProducts.isLoadingProducts;
  }
  if (!isLoadingProducts) {
    isLoadingProducts = 0 === products.length;
  }
  items = [products];
  const memo = noop.useMemo(() => apply.chunk(products, 3), items);
  const items1 = [rounded];
  const callback = noop.useCallback((nativeEvent) => {
    closure_0(nativeEvent.nativeEvent.layout.width);
  }, []);
  [][0] = rounded;
  const callback1 = noop.useCallback(
    (products) => <ResultRow products={products.item} rowIndex={products.index} tileSize={rounded} />,
    items1,
  );
  const obj6 = { style: gridContent.container, onLayout: callback, children: null };
  if (rounded <= 0) {
    obj6.children = null;
    return <tmp14 {...obj6} />;
  } else {
    if (isLoadingProducts) {
      const obj7 = {
        accessibilityLabel: null,
        data: null,
        keyExtractor: null,
        renderItem: null,
        contentContainerStyle: null,
        scrollEnabled: false,
      };
      const intl2 = tmp4(tmp[14]).intl;
      obj7.accessibilityLabel = intl2.string(tmp4(tmp[14]).t.ZTNur7);
      tmp = data;
      obj7.data = data;
      obj7.keyExtractor = getSkeletonRowKey;
      obj7.renderItem = tmp12;
      gridContent = gridContent.gridContent;
      obj7.contentContainerStyle = gridContent;
      let obj8 = obj7;
    } else {
      obj8 = {
        accessibilityRole: "list",
        accessibilityLabel: null,
        data: null,
        keyExtractor: null,
        renderItem: null,
        contentContainerStyle: null,
        showsVerticalScrollIndicator: false,
      };
      const intl = tmp4(tmp[14]).intl;
      obj8.accessibilityLabel = intl.string(tmp4(tmp[14]).t.arz34K);
      obj8.data = memo;
      obj8.keyExtractor = getRowKey;
      obj8.renderItem = callback1;
      obj8.contentContainerStyle = gridContent.gridContent;
    }
    jsx(tmp4(tmp[13]).FlashList, obj8);
  }
  const obj5 = require("useCollectiblesShopSearchProducts");
}
