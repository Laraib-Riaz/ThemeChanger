/**
 * App root. Kept tiny on purpose — all wiring lives in AppProviders and the
 * navigators. Entry point is `index.js` at the project root.
 */
import React from 'react';
import { AppProviders } from './providers/AppProviders';
import { RootNavigator } from './navigation/RootNavigator';

export default function App() {
  return (
    <AppProviders>
      <RootNavigator />
    </AppProviders>
  );
}
