import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import VendorLoginScreen from "../screens/VendorLoginScreen";
import VendorOtpScreen from "../screens/VendorOtpScreen";
import VendorHomeScreen from "../screens/VendorHomeScreen";
import VendorMenuScreen from "../screens/VendorMenuScreen";
import VendorAnalyticsScreen from "../screens/VendorAnalyticsScreen";

const Stack = createNativeStackNavigator();

export default function VendorStack() {
  return (
    <Stack.Navigator
      initialRouteName="VendorLogin"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="VendorLogin" component={VendorLoginScreen} />
      <Stack.Screen name="VendorOtp" component={VendorOtpScreen} />
      <Stack.Screen name="VendorHome" component={VendorHomeScreen} />
      <Stack.Screen name="VendorMenu" component={VendorMenuScreen} />
      <Stack.Screen name="VendorAnalytics" component={VendorAnalyticsScreen} />
    </Stack.Navigator>
  );
}
