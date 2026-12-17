// _runtime/01821_SVG_PATH_PROPERTIES_CONFIG.js
import SVG_COMMON_PROPERTIES_CONFIG from "01808_SVG_COMMON_PROPERTIES_CONFIG.js";
import processSVGPath from "01809_processSVGPath.js";

const obj = {};
const merged = Object.assign(SVG_COMMON_PROPERTIES_CONFIG.SVG_COMMON_PROPERTIES_CONFIG);
obj.d = { process: processSVGPath.processSVGPath };

export const SVG_PATH_PROPERTIES_CONFIG = obj;
