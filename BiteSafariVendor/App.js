import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import VendorStack from "./src/navigation/VendorStack";

export default function App() {
  return (
    <NavigationContainer>
      <VendorStack />
    </NavigationContainer>
  );
}
