// === Module 8941: ? ===

// Module 8941
import nitroFetch from "nitroFetch" /* 8942 */;
import NitroRequest from "NitroRequest" /* 8945 */;
import normalizeName from "normalizeName" /* 8946 */;
import decodeFormComponent from "decodeFormComponent" /* 8950 */;
import NetworkInspectorImpl from "NetworkInspectorImpl" /* 8956 */;
import shellEscape from "shellEscape" /* 8957 */;
import hybridObject from "hybridObject" /* 8958 */;
import _mod8965 from "module_8965" /* 8965 */;
import _mod8967 from "module_8967" /* 8967 */;
import _profileFetch from "_profileFetch" /* 8968 */;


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
export const XMLHttpRequest = _mod8965.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod8967.registerTokenRefresh;
export const clearTokenRefresh = _mod8967.clearTokenRefresh;
export const callRefreshEndpoint = _mod8967.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod8967.getStoredTokenRefreshConfig;
export const getNestedField = _mod8967.getNestedField;
export const applyTemplate = _mod8967.applyTemplate;
export const NetworkInspector = NetworkInspectorImpl.NetworkInspector;
export const generateCurl = shellEscape.generateCurl;
export const profileFetch = _profileFetch.profileFetch;