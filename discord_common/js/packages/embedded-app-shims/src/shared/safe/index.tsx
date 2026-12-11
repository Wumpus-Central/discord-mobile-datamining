// discord_common/js/packages/embedded-app-shims/src/shared/safe/index.tsx
import passThrough_mod from "passThrough.tsx";
import size from "../../../../../../../_runtime/metro/00002__.js";

const obj = {
  asIterable: passThrough.asIterable,
  captureMessageData: passThrough.captureMessageData,
  Array: null,
  Map: null,
  Set: null,
  WeakMap: null,
  WeakSet: null,
  Function: null,
  Event: null,
  KeyboardEvent: null,
  NavigateEvent: null,
  NavigationDestination: null,
  URL: null,
  EventTarget: null,
  MessageEvent: null,
  PageTransitionEvent: null,
  MessageChannel: null,
  MessagePort: null,
  Document: null,
  DocumentFragment: null,
  HTMLTemplateElement: null,
  DOMParser: null,
  Node: null,
  HTMLElement: null,
  Element: null,
  Attr: null,
  NodeList: null,
  Worker: null,
  Blob: null,
  String: null,
  HTMLMediaElement: null,
  MediaStream: null,
  AudioNode: null,
  BaseAudioContext: null,
  OfflineAudioContext: null,
  GainNode: null,
  AudioParam: null,
  AnalyserNode: null,
  Window: null,
  Object: null,
  ObjectURL: null,
  Math: null,
  Reflect: null,
  Symbol: null,
  Crypto: null,
  Constructor: null,
};
let passThrough = passThrough_mod;
obj.Array = passThrough.protectPrototype(
  "Array",
  ["every", "filter", "forEach", "includes", "indexOf", "map", "push", "some"],
  { chainable: ["filter", "map"] },
);
let passThrough = passThrough_mod;
obj.Map = passThrough.protectPrototype("Map", ["delete", "forEach", "get", "has", "set", "size"]);
let passThrough = passThrough_mod;
obj.Set = passThrough.protectPrototype("Set", ["add", "delete", "forEach", "has", "size"]);
let passThrough = passThrough_mod;
obj.WeakMap = passThrough.protectPrototype("WeakMap", ["delete", "get", "set"]);
let passThrough = passThrough_mod;
obj.WeakSet = passThrough.protectPrototype("WeakSet", ["add", "has"]);
let passThrough = passThrough_mod;
obj.Function = passThrough.protectPrototype("Function", ["apply", "bind", "call"]);
let passThrough = passThrough_mod;
obj.Event = passThrough.protectPrototype("Event", ["preventDefault", "stopImmediatePropagation", "target"]);
let passThrough = passThrough_mod;
obj.KeyboardEvent = passThrough.protectPrototype("KeyboardEvent", [
  "altKey",
  "ctrlKey",
  "isComposing",
  "keyCode",
  "metaKey",
  "shiftKey",
]);
let passThrough = passThrough_mod;
obj.NavigateEvent = passThrough.protectPrototype("NavigateEvent", ["destination"]);
let passThrough = passThrough_mod;
obj.NavigationDestination = passThrough.protectPrototype("NavigationDestination", ["url"]);
let passThrough = passThrough_mod;
obj.URL = passThrough.protectPrototype("URL", ["href", "origin", "pathname", "search"]);
let passThrough = passThrough_mod;
obj.EventTarget = passThrough.protectPrototype("EventTarget", ["addEventListener", "dispatchEvent"]);
let passThrough = passThrough_mod;
obj.MessageEvent = passThrough.protectPrototype("MessageEvent", ["data", "origin", "ports", "source"]);
let passThrough = passThrough_mod;
obj.PageTransitionEvent = passThrough.protectPrototype("PageTransitionEvent", ["persisted"]);
let passThrough = passThrough_mod;
obj.MessageChannel = passThrough.protectPrototype("MessageChannel", ["port1", "port2"]);
let passThrough = passThrough_mod;
obj.MessagePort = passThrough.protectPrototype("MessagePort", ["close", "onmessage", "postMessage"]);
let passThrough = passThrough_mod;
obj.Document = passThrough.protectPrototype("Document", [
  "defaultView",
  "documentElement",
  "hasFocus",
  "querySelectorAll",
]);
let passThrough = passThrough_mod;
obj.DocumentFragment = passThrough.protectPrototype("DocumentFragment", ["querySelectorAll"]);
let passThrough = passThrough_mod;
obj.HTMLTemplateElement = passThrough.protectPrototype("HTMLTemplateElement", ["content"]);
let passThrough = passThrough_mod;
obj.DOMParser = passThrough.protectPrototype("DOMParser", ["parseFromString"]);
let passThrough = passThrough_mod;
obj.Node = passThrough.protectPrototype("Node", [
  "baseURI",
  "childNodes",
  "nodeType",
  "ownerDocument",
  "parentNode",
  "textContent",
]);
let passThrough = passThrough_mod;
obj.HTMLElement = passThrough.protectPrototype("HTMLElement", ["nonce"]);
let passThrough = passThrough_mod;
obj.Element = passThrough.protectPrototype("Element", [
  "getAttribute",
  "getAttributeNS",
  "hasAttribute",
  "localName",
  "outerHTML",
  "querySelectorAll",
  "remove",
  "setAttribute",
  "setAttributeNS",
  "shadowRoot",
]);
let passThrough = passThrough_mod;
obj.Attr = passThrough.protectPrototype("Attr", ["localName", "ownerElement", "value"]);
let passThrough = passThrough_mod;
obj.NodeList = passThrough.protectPrototype("NodeList", ["item", "length"]);
let passThrough = passThrough_mod;
obj.Worker = passThrough.protectPrototype("Worker", ["terminate"]);
let passThrough = passThrough_mod;
obj.Blob = passThrough.protectPrototype("Blob", ["type"]);
let passThrough = passThrough_mod;
obj.String = passThrough.protectPrototype("String", [
  "concat",
  "indexOf",
  "slice",
  "startsWith",
  "toLowerCase",
  "trim",
  "trimStart",
]);
let passThrough = passThrough_mod;
obj.HTMLMediaElement = passThrough.protectPrototype("HTMLMediaElement", ["ended", "paused", "srcObject", "volume"]);
let passThrough = passThrough_mod;
obj.MediaStream = passThrough.protectPrototype("MediaStream", ["getAudioTracks"]);
let passThrough = passThrough_mod;
obj.AudioNode = passThrough.protectPrototype("AudioNode", ["context"]);
let passThrough = passThrough_mod;
obj.BaseAudioContext = passThrough.protectPrototype("BaseAudioContext", [
  "createAnalyser",
  "createGain",
  "destination",
  "state",
]);
let passThrough = passThrough_mod;
obj.OfflineAudioContext = passThrough.protectPrototype("OfflineAudioContext", ["length"]);
let passThrough = passThrough_mod;
obj.GainNode = passThrough.protectPrototype("GainNode", ["gain"]);
let passThrough = passThrough_mod;
obj.AudioParam = passThrough.protectPrototype("AudioParam", ["value"]);
let passThrough = passThrough_mod;
obj.AnalyserNode = passThrough.protectPrototype("AnalyserNode", ["fftSize", "getFloatTimeDomainData"]);
let passThrough = passThrough_mod;
obj.Window = passThrough.protectWindow([
  "clearInterval",
  "closed",
  "document",
  "length",
  "location",
  "opener",
  "origin",
  "parent",
  "postMessage",
  "queueMicrotask",
  "setInterval",
  "speechSynthesis",
  "top",
]);
let passThrough = passThrough_mod;
obj.Object = passThrough.protectStatics("Object", [
  "defineProperty",
  "getOwnPropertyDescriptor",
  "getOwnPropertyNames",
  "getPrototypeOf",
  "hasOwn",
  "keys",
  "setPrototypeOf",
]);
let passThrough = passThrough_mod;
obj.ObjectURL = passThrough.protectStatics("URL", ["createObjectURL", "revokeObjectURL"]);
let passThrough = passThrough_mod;
obj.Math = passThrough.protectStatics("Math", ["abs"]);
let passThrough = passThrough_mod;
obj.Reflect = passThrough.protectStatics("Reflect", ["apply", "construct", "defineProperty", "deleteProperty", "get"]);
let passThrough = passThrough_mod;
obj.Symbol = passThrough.protectStatics("Symbol", ["asyncIterator", "iterator", "toStringTag"]);
let passThrough = passThrough_mod;
obj.Crypto = passThrough.protectStatics("crypto", ["getRandomValues"]);
let passThrough = passThrough_mod;
obj.Constructor = passThrough.protectConstructors([
  "Blob",
  "Boolean",
  "Error",
  "Proxy",
  "Float32Array",
  "Map",
  "MessageChannel",
  "MessageEvent",
  "Set",
  "Uint32Array",
  "URL",
  "String",
  "Uint8Array",
  "WeakMap",
  "WeakSet",
]);
const result = size.fileFinishedImporting("../discord_common/js/packages/embedded-app-shims/src/shared/safe/index.tsx");

export const Safe = obj;
