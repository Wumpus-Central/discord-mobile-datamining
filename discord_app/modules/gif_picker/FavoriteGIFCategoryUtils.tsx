// discord_app/modules/gif_picker/FavoriteGIFCategoryUtils.tsx
import applyDefault from "../../../_runtime/00012_apply.js";
import frecency_user_settings from "../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/frecency_user_settings.tsx";
import GifPickerUtils from "GifPickerUtils.tsx";
import size from "../../../_runtime/metro/00002__.js";

function sortFavoriteGIFCategories(arr) {
  return applyDefault.sortBy(arr, "order");
}
const result = size.fileFinishedImporting("modules/gif_picker/FavoriteGIFCategoryUtils.tsx");

export const MAX_FAVORITE_GIF_CATEGORIES = 100;
export const MAX_FAVORITE_GIF_CATEGORY_NAME_LENGTH = 100;
export { sortFavoriteGIFCategories };
export function getFavoriteGIFCategoryTiles(arg0, gifs, arr) {
  const map = new Map(
    arr.map((id) => {
      items = [id.id, []];
      return items;
    }),
  );
  items = [];
  const iter = arg0[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    let flag = false;
    let tmp3 = gifs[nextResult.url];
    let categoryIds;
    if (tmp3 != null) {
      categoryIds = tmp3.categoryIds;
    }
    let tmp5 = new.target;
    let tmp6 = new.target;
    set = new Set(categoryIds);
    for (const item10036 of set) {
      value = map.get(item10036);
      let arr2 = value;
      if (null != value) {
        arr = arr2.push(tmp2);
        flag = true;
      }
      continue;
    }
    if (!flag) {
      let arr5 = items.push(tmp2);
    }
    continue;
  }
  let obj = {
    tiles: sortFavoriteGIFCategories(arr).map((id) => {
      id = id.id;
      const obj = { categoryId: id, name: id.name, items: null };
      items = map.get(id);
      if (items == null) {
        items = [];
      }
      obj.items = items;
      return obj;
    }),
    uncategorized: items,
  };
  return obj;
}
export function pickFavoriteGIFCategoryCover(items, src) {
  closure_0 = src;
  let found = items.find((src) => src.src === closure_0);
  if (found == null) {
    found = applyDefault.sample(items);
  }
  if (null != found) {
    ({ src: obj3.src, format: obj3.format } = found);
    let obj5 = { src: null, format: null };
    const obj2 = { src: null, format: null };
  } else {
    obj5 = { src: GifPickerUtils.FAVORITE_GIFS_TILE_FALLBACK_SRC, format: frecency_user_settings.GIFType.IMAGE };
  }
  return obj5;
}
export function addFavoriteGIFCategory(categories, id, arr) {
  if (categories.categories.length >= 100) {
    return false;
  } else {
    categories = categories.categories;
    let num = applyDefault.max(categories.map((order) => order.order));
    if (num == null) {
      num = -1;
    }
    const categories1 = categories.categories;
    const obj = { id, name: arr.slice(0, 100), order: num + 1 };
    arr = categories1.push(obj);
    return true;
  }
}
export function renameFavoriteGIFCategory(categories, arg1, arr) {
  closure_0 = arg1;
  categories = categories.categories;
  const found = categories.find((id) => id.id === closure_0);
  let flag = null != found;
  if (flag) {
    found.name = arr.slice(0, 100);
    flag = true;
  }
  return flag;
}
export function deleteFavoriteGIFCategory(categories, arg1) {
  closure_0 = arg1;
  categories = categories.categories;
  if (categories.some((id) => id.id === closure_0)) {
    const categories1 = categories.categories;
    categories.categories = categories1.filter((id) => id.id !== closure_0);
    const _Object = Object;
    const values = Object.values(categories.gifs);
    for (const item10021 of values) {
      let categoryIds = item10021.categoryIds;
      if (categoryIds.includes(arg1)) {
        let categoryIds1 = item10021.categoryIds;
        item10021.categoryIds = categoryIds1.filter((item) => item !== closure_0);
      }
      continue;
    }
    return true;
  } else {
    return false;
  }
}
export function reorderFavoriteGIFCategories(arg0, arr) {
  let flag = false;
  const iter = arg0.categories[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    value = map.get(nextResult.id);
    let tmp4 = value;
    let tmp5 = null != value;
    if (tmp5) {
      tmp5 = tmp4 !== tmp2.order;
    }
    if (tmp5) {
      tmp2.order = tmp4;
      flag = true;
    }
    continue;
  }
  return flag;
}
export function setFavoriteGIFInCategory(categories, url, arg2, arg3) {
  closure_0 = arg2;
  if (null != categories.gifs[url]) {
    categories = categories.categories;
    if (categories.some((id) => id.id === closure_0)) {
      const categoryIds = tmp.categoryIds;
      if (categoryIds.includes(arg2) === arg3) {
        return false;
      } else {
        const categoryIds1 = tmp.categoryIds;
        if (arg3) {
          if (categoryIds1.length >= 100) {
            return false;
          } else {
            items = [];
            items[HermesBuiltin.arraySpread(tmp.categoryIds, 0)] = arg2;
            tmp.categoryIds = items;
          }
        } else {
          tmp.categoryIds = categoryIds1.filter((item) => item !== closure_0);
        }
        return true;
      }
    }
  }
  return false;
}
