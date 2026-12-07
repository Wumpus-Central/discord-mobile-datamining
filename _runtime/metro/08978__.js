// === Module 8978: ? ===

// Module 8978
import nitroFetch from "nitroFetch" /* 8979 */;
import NitroRequest from "NitroRequest" /* 8982 */;
import normalizeName from "normalizeName" /* 8983 */;
import decodeFormComponent from "decodeFormComponent" /* 8987 */;
import NetworkInspectorImpl from "NetworkInspectorImpl" /* 8993 */;
import shellEscape from "shellEscape" /* 8994 */;
import hybridObject from "hybridObject" /* 8995 */;
import _mod9002 from "module_9002" /* 9002 */;
import _mod9004 from "module_9004" /* 9004 */;
import _profileFetch from "_profileFetch" /* 9005 */;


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
export const XMLHttpRequest = _mod9002.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9004.registerTokenRefresh;
export const clearTokenRefresh = _mod9004.clearTokenRefresh;
export const callRefreshEndpoint = _mod9004.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9004.getStoredTokenRefreshConfig;
export const getNestedField = _mod9004.getNestedField;
export const applyTemplate = _mod9004.applyTemplate;
export const NetworkInspector = NetworkInspectorImpl.NetworkInspector;
export const generateCurl = shellEscape.generateCurl;
export const profileFetch = _profileFetch.profileFetch;