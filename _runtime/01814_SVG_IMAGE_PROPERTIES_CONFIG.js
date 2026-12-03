// _runtime/01814_SVG_IMAGE_PROPERTIES_CONFIG.js
import SVG_COMMON_PROPERTIES_CONFIG from "01804_SVG_COMMON_PROPERTIES_CONFIG.js";

const obj = {};
const merged = Object.assign(SVG_COMMON_PROPERTIES_CONFIG.SVG_COMMON_PROPERTIES_CONFIG);
obj.width = true;
obj.height = true;
obj.x = true;
obj.y = true;

export const SVG_IMAGE_PROPERTIES_CONFIG = obj;
