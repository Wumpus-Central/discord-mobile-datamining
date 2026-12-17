// _runtime/metro/16404__.js

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
