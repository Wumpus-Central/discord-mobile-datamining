// discord_app/modules/gif_picker/FavoriteGIFHooks.tsx
import applyDefault from "../../../_runtime/00012_apply.js";
import FavoriteGIFCategoryUtils from "FavoriteGIFCategoryUtils.tsx";
import FrecencyUserSettingsHooks from "../user_settings/FrecencyUserSettingsHooks.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import noop from "../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
let closure_5 = {};
let closure_6 = [];
const size = fn(2);
const result = size.fileFinishedImporting("modules/gif_picker/FavoriteGIFHooks.tsx");

export function useFavoriteGIFs() {
  if (flag === undefined) {
    flag = true;
  }
  const favoriteGifs = FrecencyUserSettingsHooks.useFrecencySettings(flag).favoriteGifs;
  let gifs;
  if (favoriteGifs != null) {
    gifs = favoriteGifs.gifs;
  }
  if (gifs == null) {
    gifs = closure_5;
  }
  return gifs;
}
export function useSortedFavoriteGIFs(transformFavoriteGifUrl) {
  _require = transformFavoriteGifUrl;
  const favoriteGifs = require("FrecencyUserSettingsHooks").useFrecencySettings(true).favoriteGifs;
  let gifs;
  if (favoriteGifs != null) {
    gifs = favoriteGifs.gifs;
  }
  if (gifs == null) {
    gifs = closure_5;
  }
  items = [gifs, transformFavoriteGifUrl];
  return noop.useMemo(() => {
    const mapped = applyDefault(gifs).map((src, url) => {
      const obj = {};
      const merged = Object.assign(src);
      obj.url = url;
      src = undefined;
      if (transformFavoriteGifUrl != null) {
        src = tmp2(src.src, url);
      }
      if (src == null) {
        src = src.src;
      }
      obj.src = src;
      return obj;
    });
    const arr = applyDefault(gifs);
    const sortByResult = mapped.sortBy("order");
    return mapped.sortBy("order").reverse().value();
  }, items);
}
export function useShouldShowTooltipOnFavorite() {
  const favoriteGifs = FrecencyUserSettingsHooks.useFrecencySettings().favoriteGifs;
  let flag;
  if (favoriteGifs != null) {
    flag = favoriteGifs.hideTooltip;
  }
  if (flag == null) {
    flag = false;
  }
  return flag;
}
export function useIsFavoriteGIF(arg0) {
  if (flag === undefined) {
    flag = true;
  }
  if (flag === undefined) {
    flag = true;
  }
  const favoriteGifs = FrecencyUserSettingsHooks.useFrecencySettings(flag).favoriteGifs;
  let gifs;
  if (favoriteGifs != null) {
    gifs = favoriteGifs.gifs;
  }
  if (gifs == null) {
    gifs = closure_5;
  }
  return null != gifs[arg0];
}
export function useFavoriteGIFCategories() {
  if (flag === undefined) {
    flag = true;
  }
  let categories;
  const favoriteGifs = categories(11189).useFrecencySettings(flag).favoriteGifs;
  categories = undefined;
  if (favoriteGifs != null) {
    categories = favoriteGifs.categories;
  }
  if (categories == null) {
    categories = closure_6;
  }
  items = [categories];
  return noop.useMemo(() => FavoriteGIFCategoryUtils.sortFavoriteGIFCategories(closure_0), items);
}
export function useFavoriteGIFCategoryTiles(arg0) {
  _require = arg0;
  const favoriteGifs = require("FrecencyUserSettingsHooks").useFrecencySettings(true).favoriteGifs;
  let gifs;
  if (favoriteGifs != null) {
    gifs = favoriteGifs.gifs;
  }
  if (gifs == null) {
    gifs = memo2;
  }
  closure_129_0 = undefined;
  let obj = require("FrecencyUserSettingsHooks");
  const favoriteGifs2 = require("FrecencyUserSettingsHooks").useFrecencySettings(true).favoriteGifs;
  let categories;
  if (favoriteGifs2 != null) {
    categories = favoriteGifs2.categories;
  }
  if (categories == null) {
    categories = closure_6;
  }
  closure_129_0 = categories;
  items = [categories];
  memo = first.useMemo(() => FavoriteGIFCategoryUtils.sortFavoriteGIFCategories(closure_0), items);
  const items1 = [arg0, gifs, memo];
  const memo1 = first.useMemo(() => {
    let favoriteGIFCategoryTiles = null;
    if (memo.length > 0) {
      favoriteGIFCategoryTiles = FavoriteGIFCategoryUtils.getFavoriteGIFCategoryTiles(closure_0, gifs, tmp);
    }
    return favoriteGIFCategoryTiles;
  }, items1);
  const tmp7 = memo1(first.useState({}), 2);
  first = tmp7[0];
  const items2 = [memo1, first];
  memo2 = first.useMemo(() => {
    let tiles;
    if (memo1 != null) {
      tiles = memo1.tiles;
    }
    if (tiles == null) {
      tiles = [];
    }
    return Object.fromEntries(
      tiles.map((categoryId) => {
        categoryId = categoryId.categoryId;
        items = [categoryId];
        let src;
        if (first[categoryId] != null) {
          src = tmp.src;
        }
        items[1] = closure_0(memo[4]).pickFavoriteGIFCategoryCover(categoryId.items, src);
        return items;
      }),
    );
  }, items2);
  const obj3 = first;
  const tmpResult = require("FrecencyUserSettingsHooks");
  if (!obj4.isEqual(memo2, first)) {
    tmp7[1](memo2);
  }
  const items3 = [memo1, memo2];
  return obj3.useMemo(() => {
    let tmp2 = null;
    if (null != memo1) {
      const obj = { tiles: null, uncategorized: null };
      const tiles = memo1.tiles;
      obj.tiles = tiles.map((categoryId) => {
        categoryId = categoryId.categoryId;
        const merged = Object.assign(memo2[categoryId]);
        return { categoryId, name: categoryId.name };
      });
      obj.uncategorized = memo1.uncategorized;
      tmp2 = obj;
    }
    return tmp2;
  }, items3);
}
