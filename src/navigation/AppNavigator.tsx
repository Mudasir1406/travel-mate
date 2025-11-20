import { useSelector } from 'react-redux';
import { StoreState } from '../store/redux-store';
import { NavigationContainer } from '@react-navigation/native';
import { LoginScreen } from '../screens';
import DrawerNavigator from './drawer-navigator';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

const AppNavigator = () => {
  const { token, user } = useSelector((state: StoreState) => state.auth);
  const inset = useSafeAreaInsets();
  return (
    <SafeAreaProvider
      style={{
        paddingTop: inset.top,
        paddingBottom: inset.bottom,
        paddingLeft: inset.left,
        paddingRight: inset.right,
      }}
    >
      <NavigationContainer>
        {token ? <DrawerNavigator /> : <LoginScreen />}
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default AppNavigator;
