// _runtime/metro/16592__.js

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
