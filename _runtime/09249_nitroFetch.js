// _runtime/09249_nitroFetch.js
import _nitroFetch from "09251__nitroFetch.js";
import NitroRequest from "09252_NitroRequest.js";
import normalizeName from "09253_normalizeName.js";
import decodeFormComponent from "09257_decodeFormComponent.js";
import _mod9268 from "metro/09268__.js";
import _prefetch from "09270__prefetch.js";
import _nitroFetchOnWorklet from "09271__nitroFetchOnWorklet.js";
import e from "metro/09250__.js";

export const nitroFetch = _nitroFetch.nitroFetch;
export const prefetch = _prefetch.prefetch;
export const prefetchOnAppStart = _prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = _prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = _prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = _prefetch.__readAutoPrefetchQueue;
export const nitroFetchOnWorklet = _nitroFetchOnWorklet.nitroFetchOnWorklet;
export const buildNitroRequestPure = _mod9268.buildNitroRequestPure;
export const NitroHeaders = normalizeName.NitroHeaders;
export const NitroResponse = decodeFormComponent.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
