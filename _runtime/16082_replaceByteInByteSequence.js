// === Module 16082: replaceByteInByteSequence ===

// Module 16082 (replaceByteInByteSequence)
import _mod16083 from "module_16083" /* 16083 */;
import _mod16087 from "module_16087" /* 16087 */;
import _mod16090 from "module_16090" /* 16090 */;

const obj = {};
const _URL = _mod16083.URL;
_URL.install(obj);
const _URLSearchParams = _mod16083.URLSearchParams;
_URLSearchParams.install(obj);
({ URL: exports.URL, URLSearchParams: exports.URLSearchParams } = obj);

export const parseURL = _mod16087.parseURL;
export const basicURLParse = _mod16087.basicURLParse;
export const serializeURL = _mod16087.serializeURL;
export const serializeHost = _mod16087.serializeHost;
export const serializeInteger = _mod16087.serializeInteger;
export const serializeURLOrigin = _mod16087.serializeURLOrigin;
export const setTheUsername = _mod16087.setTheUsername;
export const setThePassword = _mod16087.setThePassword;
export const cannotHaveAUsernamePasswordPort = _mod16087.cannotHaveAUsernamePasswordPort;
export const percentDecode = _mod16090.percentDecode;