// === Module 9132: ? ===

// Module 9132
import nitroFetch from "nitroFetch" /* 9133 */;
import NitroRequest from "NitroRequest" /* 9136 */;
import normalizeName from "normalizeName" /* 9137 */;
import decodeFormComponent from "decodeFormComponent" /* 9141 */;
import NetworkInspectorImpl from "NetworkInspectorImpl" /* 9147 */;
import shellEscape from "shellEscape" /* 9148 */;
import hybridObject from "hybridObject" /* 9149 */;
import _mod9156 from "module_9156" /* 9156 */;
import _mod9158 from "module_9158" /* 9158 */;
import _profileFetch from "_profileFetch" /* 9159 */;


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
export const XMLHttpRequest = _mod9156.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9158.registerTokenRefresh;
export const clearTokenRefresh = _mod9158.clearTokenRefresh;
export const callRefreshEndpoint = _mod9158.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9158.getStoredTokenRefreshConfig;
export const getNestedField = _mod9158.getNestedField;
export const applyTemplate = _mod9158.applyTemplate;
export const NetworkInspector = NetworkInspectorImpl.NetworkInspector;
export const generateCurl = shellEscape.generateCurl;
export const profileFetch = _profileFetch.profileFetch;