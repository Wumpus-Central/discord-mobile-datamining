// === Module 11020: GifPickerUtils ===

// Module 11020 (GifPickerUtils)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/gif_picker/GifPickerUtils.tsx");

export const FAVORITE_GIFS_TILE_FALLBACK_SRC = "https://media.giphy.com/media/1TOSaJsWtnhe0/giphy.gif";
export function filterFavoriteGIFsByQuery(favorites, first1) {
  if ("" === first1) {
    return favorites;
  } else {
    closure_0 = first1.toLowerCase().replace(/[-_ ]/g, "");
    return favorites.filter((url) => {
      const replaced = url.url.toLowerCase().replace(/[-_]/g, "");
      return replaced.includes(closure_0);
    });
  }
}