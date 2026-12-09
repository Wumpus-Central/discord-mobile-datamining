// === Module 9002: ? ===

// Module 9002
import nitroFetch from "nitroFetch" /* 9003 */;
import NitroRequest from "NitroRequest" /* 9006 */;
import normalizeName from "normalizeName" /* 9007 */;
import decodeFormComponent from "decodeFormComponent" /* 9011 */;
import NetworkInspectorImpl from "NetworkInspectorImpl" /* 9017 */;
import shellEscape from "shellEscape" /* 9018 */;
import hybridObject from "hybridObject" /* 9019 */;
import _mod9026 from "module_9026" /* 9026 */;
import _mod9028 from "module_9028" /* 9028 */;
import _profileFetch from "_profileFetch" /* 9029 */;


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
export const XMLHttpRequest = _mod9026.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9028.registerTokenRefresh;
export const clearTokenRefresh = _mod9028.clearTokenRefresh;
export const callRefreshEndpoint = _mod9028.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9028.getStoredTokenRefreshConfig;
export const getNestedField = _mod9028.getNestedField;
export const applyTemplate = _mod9028.applyTemplate;
export const NetworkInspector = NetworkInspectorImpl.NetworkInspector;
export const generateCurl = shellEscape.generateCurl;
export const profileFetch = _profileFetch.profileFetch;