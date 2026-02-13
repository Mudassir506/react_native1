/**
 * E-commerce React Native App
 * @format
 */

import React from 'react';
import {Provider} from 'react-redux';
import {StatusBar} from 'react-native';
import {store} from './src/store';
import AppNavigator from './src/navigation/AppNavigator';

function App(): React.JSX.Element {
  return (
    <Provider store={store}>
      <StatusBar barStyle="light-content" backgroundColor="#3498db" />
      <AppNavigator />
    </Provider>
  );
}

export default App;
