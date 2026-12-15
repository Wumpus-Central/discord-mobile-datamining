// _runtime/09125_nitroFetch.js
import _nitroFetch from "09127__nitroFetch.js";
import NitroRequest from "09128_NitroRequest.js";
import normalizeName from "09129_normalizeName.js";
import decodeFormComponent from "09133_decodeFormComponent.js";
import _mod9144 from "metro/09144__.js";
import _prefetch from "09146__prefetch.js";
import _nitroFetchOnWorklet from "09147__nitroFetchOnWorklet.js";
import e from "metro/09126__.js";

export const nitroFetch = _nitroFetch.nitroFetch;
export const prefetch = _prefetch.prefetch;
export const prefetchOnAppStart = _prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = _prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = _prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = _prefetch.__readAutoPrefetchQueue;
export const nitroFetchOnWorklet = _nitroFetchOnWorklet.nitroFetchOnWorklet;
export const buildNitroRequestPure = _mod9144.buildNitroRequestPure;
export const NitroHeaders = normalizeName.NitroHeaders;
export const NitroResponse = decodeFormComponent.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
