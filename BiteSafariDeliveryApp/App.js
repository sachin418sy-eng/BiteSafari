import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import DeliveryStack from "./src/navigation/DeliveryStack";

export default function App() {
  return (
    <NavigationContainer>
      <DeliveryStack />
    </NavigationContainer>
  );
}
