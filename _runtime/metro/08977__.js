// === Module 8977: ? ===

// Module 8977
import nitroFetch from "nitroFetch" /* 8978 */;
import NitroRequest from "NitroRequest" /* 8981 */;
import normalizeName from "normalizeName" /* 8982 */;
import decodeFormComponent from "decodeFormComponent" /* 8986 */;
import NetworkInspectorImpl from "NetworkInspectorImpl" /* 8992 */;
import shellEscape from "shellEscape" /* 8993 */;
import hybridObject from "hybridObject" /* 8994 */;
import _mod9001 from "module_9001" /* 9001 */;
import _mod9003 from "module_9003" /* 9003 */;
import _profileFetch from "_profileFetch" /* 9004 */;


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
export const XMLHttpRequest = _mod9001.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9003.registerTokenRefresh;
export const clearTokenRefresh = _mod9003.clearTokenRefresh;
export const callRefreshEndpoint = _mod9003.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9003.getStoredTokenRefreshConfig;
export const getNestedField = _mod9003.getNestedField;
export const applyTemplate = _mod9003.applyTemplate;
export const NetworkInspector = NetworkInspectorImpl.NetworkInspector;
export const generateCurl = shellEscape.generateCurl;
export const profileFetch = _profileFetch.profileFetch;