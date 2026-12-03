// === Module 15909: ? ===

// Module 15909
import emitUnicodeLanguageId from "emitUnicodeLanguageId" /* 15910 */;
import compareKV from "compareKV" /* 15911 */;
import likelySubtags from "likelySubtags" /* 15914 */;
import _mod15915 from "module_15915" /* 15915 */;
import e_mod from "e" /* 1159 */;

const require = globalThis.__r;

let e = e_mod;
e.__exportStar(emitUnicodeLanguageId, exports);
let e = e_mod;
e.__exportStar(_mod15915, exports);
let e = e_mod;
e.__exportStar(likelySubtags, exports);

export function getCanonicalLocales(items) {
  if (undefined === items) {
    items = [];
  } else {
    let arr3 = items;
    if (typeof items === "string") {
      const items1 = [items];
      arr3 = items1;
    }
    const items2 = [];
    let num3 = 0;
    items = items2;
    if (0 < arr3.length) {
      do {
        let emitUnicodeLocaleIdResult = emitUnicodeLanguageId.emitUnicodeLocaleId(compareKV.CanonicalizeUnicodeLocaleId(require("module_15913").parseUnicodeLocaleId(arr3[num3])));
        if (items2.indexOf(emitUnicodeLocaleIdResult) < 0) {
          let arr = items2.push(emitUnicodeLocaleIdResult);
        }
        num3 = num3 + 1;
        items = items2;
      } while (num3 < arr3.length);
    }
  }
  return items;
}
export const isStructurallyValidLanguageTag = require("module_15913").isStructurallyValidLanguageTag;
export const isUnicodeLanguageSubtag = require("module_15913").isUnicodeLanguageSubtag;
export const isUnicodeRegionSubtag = require("module_15913").isUnicodeRegionSubtag;
export const isUnicodeScriptSubtag = require("module_15913").isUnicodeScriptSubtag;
export const parseUnicodeLanguageId = require("module_15913").parseUnicodeLanguageId;
export const parseUnicodeLocaleId = require("module_15913").parseUnicodeLocaleId;