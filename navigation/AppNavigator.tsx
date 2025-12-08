import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SignIn from "../screens/SignIn";
import ForgotPassword from "../screens/ForgotPassword";
import ProfileScreen from "../screens/ProfileScreen";
import WithdrawScreen from "../screens/WithdrawScreen";
import BonusScreen from "../screens/BonusScreen";
import LuckySpinScreen from "../screens/LuckySpinScreen";
import DepositDrawer from "../screens/DepositDrawer";



const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false, // Turn OFF default header
      }}
    >
      <Stack.Screen name="SignIn" component={SignIn} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="Withdraw" component={WithdrawScreen} />
      <Stack.Screen name="Bonus" component={BonusScreen } />
      <Stack.Screen name="LuckySpin" component={LuckySpinScreen } />
     <Stack.Screen name="DepositDrawer" component={DepositDrawer} />
   
      
    </Stack.Navigator>
    
  );
};

export default AppNavigator;
