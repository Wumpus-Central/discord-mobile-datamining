// === Module 9038: ? ===

// Module 9038
import nitroFetch from "nitroFetch" /* 9039 */;
import NitroRequest from "NitroRequest" /* 9042 */;
import normalizeName from "normalizeName" /* 9043 */;
import decodeFormComponent from "decodeFormComponent" /* 9047 */;
import NetworkInspectorImpl from "NetworkInspectorImpl" /* 9053 */;
import shellEscape from "shellEscape" /* 9054 */;
import hybridObject from "hybridObject" /* 9055 */;
import _mod9062 from "module_9062" /* 9062 */;
import _mod9064 from "module_9064" /* 9064 */;
import _profileFetch from "_profileFetch" /* 9065 */;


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
export const XMLHttpRequest = _mod9062.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9064.registerTokenRefresh;
export const clearTokenRefresh = _mod9064.clearTokenRefresh;
export const callRefreshEndpoint = _mod9064.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9064.getStoredTokenRefreshConfig;
export const getNestedField = _mod9064.getNestedField;
export const applyTemplate = _mod9064.applyTemplate;
export const NetworkInspector = NetworkInspectorImpl.NetworkInspector;
export const generateCurl = shellEscape.generateCurl;
export const profileFetch = _profileFetch.profileFetch;