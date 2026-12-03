// === Module 8938: ? ===

// Module 8938
import nitroFetch from "nitroFetch" /* 8939 */;
import NitroRequest from "NitroRequest" /* 8942 */;
import normalizeName from "normalizeName" /* 8943 */;
import decodeFormComponent from "decodeFormComponent" /* 8947 */;
import NetworkInspectorImpl from "NetworkInspectorImpl" /* 8953 */;
import shellEscape from "shellEscape" /* 8954 */;
import hybridObject from "hybridObject" /* 8955 */;
import _mod8962 from "module_8962" /* 8962 */;
import _mod8964 from "module_8964" /* 8964 */;
import _profileFetch from "_profileFetch" /* 8965 */;


export const fetch = nitroFetch.nitroFetch;
export const nitroFetchOnWorklet = nitroFetch.nitroFetchOnWorklet;
export const prefetch = nitroFetch.prefetch;
export const prefetchOnAppStart = nitroFetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = nitroFetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = nitroFetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = nitroFetch.__readAutoPrefetchQueue;
export const Headers = normalizeName.NitroHeaders;
export const Response = decodeFormComponent.NitroResponse;
export const Request = NitroRequest.NitroRequest;
export const XMLHttpRequest = _mod8962.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod8964.registerTokenRefresh;
export const clearTokenRefresh = _mod8964.clearTokenRefresh;
export const callRefreshEndpoint = _mod8964.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod8964.getStoredTokenRefreshConfig;
export const getNestedField = _mod8964.getNestedField;
export const applyTemplate = _mod8964.applyTemplate;
export const NetworkInspector = NetworkInspectorImpl.NetworkInspector;
export const generateCurl = shellEscape.generateCurl;
export const profileFetch = _profileFetch.profileFetch;