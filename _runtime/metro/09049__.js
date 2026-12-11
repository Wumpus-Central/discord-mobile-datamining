// === Module 9049: ? ===

// Module 9049
import nitroFetch from "nitroFetch" /* 9050 */;
import NitroRequest from "NitroRequest" /* 9053 */;
import normalizeName from "normalizeName" /* 9054 */;
import decodeFormComponent from "decodeFormComponent" /* 9058 */;
import NetworkInspectorImpl from "NetworkInspectorImpl" /* 9064 */;
import shellEscape from "shellEscape" /* 9065 */;
import hybridObject from "hybridObject" /* 9066 */;
import _mod9073 from "module_9073" /* 9073 */;
import _mod9075 from "module_9075" /* 9075 */;
import _profileFetch from "_profileFetch" /* 9076 */;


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
export const XMLHttpRequest = _mod9073.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9075.registerTokenRefresh;
export const clearTokenRefresh = _mod9075.clearTokenRefresh;
export const callRefreshEndpoint = _mod9075.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9075.getStoredTokenRefreshConfig;
export const getNestedField = _mod9075.getNestedField;
export const applyTemplate = _mod9075.applyTemplate;
export const NetworkInspector = NetworkInspectorImpl.NetworkInspector;
export const generateCurl = shellEscape.generateCurl;
export const profileFetch = _profileFetch.profileFetch;