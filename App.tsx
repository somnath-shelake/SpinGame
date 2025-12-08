/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import WelcomeScreen from './screens/WelcomScreen';
import SignIn from './screens/SignIn';
import ForgotPassword from './screens/ForgotPassword';
import ProfileScreen from './screens/ProfileScreen';
import WithdrawScreen from './screens/WithdrawScreen';
import BonusScreen from './screens/BonusScreen';
import LuckySpinScreen from './screens/LuckySpinScreen';
import DepositDrawer from './screens/DepositDrawer';



function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      {/* <DepositDrawer/> */}
      {/* <LuckySpinScreen />  */}
      {/* <BonusScreen /> */}
     {/* <WithdrawScreen/>  */}
      {/* <ProfileScreen /> */}
      {/* <ForgotPassword/>   */}
      <SignIn/>
       {/* <WelcomeScreen />  */}
        {/* <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />   */}
    </View>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
