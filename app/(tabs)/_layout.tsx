import { Tabs } from "expo-router";
import React from "react";

import { colors } from "@/components/common/GlobalStyles";
import { MAX_PRODUCTS, useProductStore } from "@/store/product-store";
import { Ionicons } from "@expo/vector-icons";

export default function TabLayout() {
  const productCount = useProductStore((s) => s.products.length);
  const atLimit = productCount >= MAX_PRODUCTS;

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.app_dark_orange,
        tabBarInactiveTintColor: colors.app_inactive_semi_dark_grey,
        headerShown: false,
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: colors.app_inactive_light_grey,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Products",
          tabBarIcon: ({ color }) => (
            <Ionicons name="cube-outline" size={26} color={color} />
          ),
          tabBarBadge: productCount > 0 ? productCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: colors.app_dark_orange,
            fontSize: 10,
          },
        }}
      />
      <Tabs.Screen
        name="addProduct"
        options={{
          title: "Add Product",
          tabBarIcon: ({ color }) => (
            <Ionicons
              name={atLimit ? "lock-closed-outline" : "add-circle-outline"}
              size={26}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
