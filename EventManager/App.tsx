import  {Provider as ReduxStoreProvider} from 'react-redux';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { store } from './store/index';
import { AppContextProvider } from './context/AppContext';
import AppNavigator from './navigation/AppNavigator';
const App: React.FC = () => {
  
  return (
    <ReduxStoreProvider store={store}>
      <AppContextProvider>
        <NavigationContainer>
          <AppNavigator/>
        </NavigationContainer>        
      </AppContextProvider>
    </ReduxStoreProvider>
  );
}

export default App;