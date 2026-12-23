// _runtime/09245_nitroFetch.js
import _nitroFetch from "09247__nitroFetch.js";
import NitroRequest from "09248_NitroRequest.js";
import normalizeName from "09249_normalizeName.js";
import decodeFormComponent from "09253_decodeFormComponent.js";
import _mod9264 from "metro/09264__.js";
import _prefetch from "09266__prefetch.js";
import _nitroFetchOnWorklet from "09267__nitroFetchOnWorklet.js";
import e from "metro/09246__.js";

export const nitroFetch = _nitroFetch.nitroFetch;
export const prefetch = _prefetch.prefetch;
export const prefetchOnAppStart = _prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = _prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = _prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = _prefetch.__readAutoPrefetchQueue;
export const nitroFetchOnWorklet = _nitroFetchOnWorklet.nitroFetchOnWorklet;
export const buildNitroRequestPure = _mod9264.buildNitroRequestPure;
export const NitroHeaders = normalizeName.NitroHeaders;
export const NitroResponse = decodeFormComponent.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
