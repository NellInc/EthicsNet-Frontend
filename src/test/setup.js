import '@testing-library/jest-dom';

function createMemoryStorage() {
  const store = new Map();
  const api = {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key) {
      const k = String(key);
      return store.has(k) ? store.get(k) : null;
    },
    key(index) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key) {
      store.delete(String(key));
    },
    setItem(key, value) {
      store.set(String(key), String(value));
    },
  };
  return new Proxy(api, {
    get(target, prop, receiver) {
      if (prop in target || typeof prop === 'symbol') {
        const val = Reflect.get(target, prop, receiver);
        return typeof val === 'function' ? val.bind(target) : val;
      }
      return store.has(String(prop)) ? store.get(String(prop)) : undefined;
    },
    set(target, prop, value) {
      if (prop in target || typeof prop === 'symbol') {
        return Reflect.set(target, prop, value);
      }
      store.set(String(prop), String(value));
      return true;
    },
    deleteProperty(target, prop) {
      if (prop in target || typeof prop === 'symbol') return false;
      store.delete(String(prop));
      return true;
    },
    ownKeys() {
      return Array.from(store.keys());
    },
    getOwnPropertyDescriptor(target, prop) {
      if (prop in target) return Object.getOwnPropertyDescriptor(target, prop);
      if (store.has(String(prop))) {
        return { value: store.get(String(prop)), writable: true, enumerable: true, configurable: true };
      }
      return undefined;
    },
  });
}

function ensureStorage(name) {
  let usable = false;
  try {
    const candidate = globalThis[name];
    usable = Boolean(candidate && typeof candidate.clear === 'function' && typeof candidate.getItem === 'function');
  } catch {
    usable = false;
  }
  if (!usable) {
    const fallback = createMemoryStorage();
    Object.defineProperty(globalThis, name, { value: fallback, configurable: true, writable: true });
    if (typeof window !== 'undefined') {
      Object.defineProperty(window, name, { value: fallback, configurable: true, writable: true });
    }
  }
}

ensureStorage('localStorage');
ensureStorage('sessionStorage');
