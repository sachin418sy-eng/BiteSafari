import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import DeliveryLoginScreen from "../screens/DeliveryLoginScreen";
import DeliveryOtpScreen from "../screens/DeliveryOtpScreen";
import DeliveryHomeScreen from "../screens/DeliveryHomeScreen";
import DeliveryProfileScreen from "../screens/DeliveryProfileScreen";
import DeliveryEarningsScreen from "../screens/DeliveryEarningsScreen";
import DeliveryTrackingScreen from "../screens/DeliveryTrackingScreen";

const Stack = createNativeStackNavigator();

export default function DeliveryStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DeliveryLogin" component={DeliveryLoginScreen} />
      <Stack.Screen name="DeliveryOtp" component={DeliveryOtpScreen} />
      <Stack.Screen name="DeliveryHome" component={DeliveryHomeScreen} />
      <Stack.Screen name="DeliveryProfile" component={DeliveryProfileScreen} />
      <Stack.Screen
        name="DeliveryEarnings"
        component={DeliveryEarningsScreen}
      />
      <Stack.Screen
        name="DeliveryTracking"
        component={DeliveryTrackingScreen}
      />
    </Stack.Navigator>
  );
}
