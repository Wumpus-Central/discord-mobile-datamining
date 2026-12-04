// === Module 9004: ? ===

// Module 9004
import nitroFetch from "nitroFetch" /* 9005 */;
import NitroRequest from "NitroRequest" /* 9008 */;
import normalizeName from "normalizeName" /* 9009 */;
import decodeFormComponent from "decodeFormComponent" /* 9013 */;
import NetworkInspectorImpl from "NetworkInspectorImpl" /* 9019 */;
import shellEscape from "shellEscape" /* 9020 */;
import hybridObject from "hybridObject" /* 9021 */;
import _mod9028 from "module_9028" /* 9028 */;
import _mod9030 from "module_9030" /* 9030 */;
import _profileFetch from "_profileFetch" /* 9031 */;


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
export const XMLHttpRequest = _mod9028.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9030.registerTokenRefresh;
export const clearTokenRefresh = _mod9030.clearTokenRefresh;
export const callRefreshEndpoint = _mod9030.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9030.getStoredTokenRefreshConfig;
export const getNestedField = _mod9030.getNestedField;
export const applyTemplate = _mod9030.applyTemplate;
export const NetworkInspector = NetworkInspectorImpl.NetworkInspector;
export const generateCurl = shellEscape.generateCurl;
export const profileFetch = _profileFetch.profileFetch;