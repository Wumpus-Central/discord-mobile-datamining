// === Module 9054: ? ===

// Module 9054
import nitroFetch from "nitroFetch" /* 9055 */;
import NitroRequest from "NitroRequest" /* 9058 */;
import normalizeName from "normalizeName" /* 9059 */;
import decodeFormComponent from "decodeFormComponent" /* 9063 */;
import NetworkInspectorImpl from "NetworkInspectorImpl" /* 9069 */;
import shellEscape from "shellEscape" /* 9070 */;
import hybridObject from "hybridObject" /* 9071 */;
import _mod9078 from "module_9078" /* 9078 */;
import _mod9080 from "module_9080" /* 9080 */;
import _profileFetch from "_profileFetch" /* 9081 */;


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
export const XMLHttpRequest = _mod9078.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9080.registerTokenRefresh;
export const clearTokenRefresh = _mod9080.clearTokenRefresh;
export const callRefreshEndpoint = _mod9080.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9080.getStoredTokenRefreshConfig;
export const getNestedField = _mod9080.getNestedField;
export const applyTemplate = _mod9080.applyTemplate;
export const NetworkInspector = NetworkInspectorImpl.NetworkInspector;
export const generateCurl = shellEscape.generateCurl;
export const profileFetch = _profileFetch.profileFetch;