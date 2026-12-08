// === Module 8986: ? ===

// Module 8986
import nitroFetch from "nitroFetch" /* 8987 */;
import NitroRequest from "NitroRequest" /* 8990 */;
import normalizeName from "normalizeName" /* 8991 */;
import decodeFormComponent from "decodeFormComponent" /* 8995 */;
import NetworkInspectorImpl from "NetworkInspectorImpl" /* 9001 */;
import shellEscape from "shellEscape" /* 9002 */;
import hybridObject from "hybridObject" /* 9003 */;
import _mod9010 from "module_9010" /* 9010 */;
import _mod9012 from "module_9012" /* 9012 */;
import _profileFetch from "_profileFetch" /* 9013 */;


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
export const XMLHttpRequest = _mod9010.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9012.registerTokenRefresh;
export const clearTokenRefresh = _mod9012.clearTokenRefresh;
export const callRefreshEndpoint = _mod9012.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9012.getStoredTokenRefreshConfig;
export const getNestedField = _mod9012.getNestedField;
export const applyTemplate = _mod9012.applyTemplate;
export const NetworkInspector = NetworkInspectorImpl.NetworkInspector;
export const generateCurl = shellEscape.generateCurl;
export const profileFetch = _profileFetch.profileFetch;