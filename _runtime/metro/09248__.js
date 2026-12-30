// === Module 9248: ? ===

// Module 9248
import nitroFetch from "nitroFetch" /* 9249 */;
import NitroRequest from "NitroRequest" /* 9252 */;
import normalizeName from "normalizeName" /* 9253 */;
import decodeFormComponent from "decodeFormComponent" /* 9257 */;
import NetworkInspectorImpl from "NetworkInspectorImpl" /* 9263 */;
import shellEscape from "shellEscape" /* 9264 */;
import hybridObject from "hybridObject" /* 9265 */;
import _mod9272 from "module_9272" /* 9272 */;
import _mod9274 from "module_9274" /* 9274 */;
import _profileFetch from "_profileFetch" /* 9275 */;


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
export const XMLHttpRequest = _mod9272.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9274.registerTokenRefresh;
export const clearTokenRefresh = _mod9274.clearTokenRefresh;
export const callRefreshEndpoint = _mod9274.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9274.getStoredTokenRefreshConfig;
export const getNestedField = _mod9274.getNestedField;
export const applyTemplate = _mod9274.applyTemplate;
export const NetworkInspector = NetworkInspectorImpl.NetworkInspector;
export const generateCurl = shellEscape.generateCurl;
export const profileFetch = _profileFetch.profileFetch;