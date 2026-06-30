/**
 * Global Jest setup — mocks native modules and native-only libraries so unit
 * tests run on Node without a device.
 */

/* eslint-disable no-undef */

// ---- react-native-mmkv (in-memory) ----
jest.mock('react-native-mmkv', () => {
  class MemoryMMKV {
    store = new Map();
    set(k, v) {
      this.store.set(k, v);
    }
    getString(k) {
      return this.store.has(k) ? String(this.store.get(k)) : undefined;
    }
    getBoolean(k) {
      return this.store.get(k);
    }
    getNumber(k) {
      return this.store.get(k);
    }
    contains(k) {
      return this.store.has(k);
    }
    remove(k) {
      return this.store.delete(k);
    }
    delete(k) {
      return this.store.delete(k);
    }
    getAllKeys() {
      return [...this.store.keys()];
    }
    clearAll() {
      this.store.clear();
    }
  }
  return {
    MMKV: MemoryMMKV,
    createMMKV: () => new MemoryMMKV(),
    existsMMKV: () => false,
    deleteMMKV: () => {},
  };
});

// ---- react-native-fs ----
jest.mock('react-native-fs', () => ({
  DocumentDirectoryPath: '/tmp/app',
  exists: jest.fn().mockResolvedValue(true),
  mkdir: jest.fn().mockResolvedValue(undefined),
  copyFile: jest.fn().mockResolvedValue(undefined),
  unlink: jest.fn().mockResolvedValue(undefined),
}));

// ---- react-native-image-picker ----
jest.mock('react-native-image-picker', () => ({
  launchImageLibrary: jest.fn(),
}));

// ---- react-native-video (simple component stub) ----
jest.mock('react-native-video', () => 'Video');

// ---- gesture handler (official jest setup) ----
jest.mock('react-native-gesture-handler', () => {
  const View = require('react-native').View;
  return {
    GestureHandlerRootView: View,
    PanGestureHandler: View,
    State: {},
    Directions: {},
  };
});
