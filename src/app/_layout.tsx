import { Tabs } from "expo-router";
import "../../global.css";
import React from "react";
import { StatusBar } from "expo-status-bar";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function RootLayout() {
  return (
    <React.Fragment>
      <StatusBar style="auto" />
      <Tabs 
      screenOptions={{ tabBarActiveTintColor: "teal" }} 
      backBehavior="order"
      >
        <Tabs.Screen 
          name="(home)" 
          options={{
            title: "Home",
            headerShown: false,
            tabBarLabel: "Dashboard",
            tabBarIcon: ({color, size}) => (
              <MaterialCommunityIcons
                name="view-dashboard"
                size={size}
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen 
          name="second" 
          options={{
            title: "Medical Info",
            headerShown: false,
            tabBarLabel: "Medical Info",
            popToTopOnBlur: true,
            tabBarIcon: ({color, size}) => (
              <MaterialCommunityIcons
                name="file-document"
                size={size}
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen 
          name="third" 
          options={{
            title: "Health Logs",
            headerShown: false,
            tabBarLabel: "Logs",
            tabBarIcon: ({color, size}) => (
              <MaterialCommunityIcons
                name="chart-line"
                size={size}
                color={color}
              />
            ),
          }}
        />
      </Tabs>
    </React.Fragment>
  );
}
