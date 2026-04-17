import {
  colors,
  pixelSizeHorizontal,
  pixelSizeVertical,
} from "@/components/common/GlobalStyles";
import AppText from "@/components/common/texts/AppText";
import LimitBanner from "@/components/LimitBanner";
import ProductCard from "@/components/ProductCard";
import useAlert from "@/hooks/useAlert";
import { MAX_PRODUCTS, useProductStore } from "@/store/product-store";
import { ProductProps } from "@/store/types";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ProductsScreen() {
  const insets = useSafeAreaInsets();

  const { products, removeProduct } = useProductStore();
  const atLimit = products.length >= MAX_PRODUCTS;
  const { showAlert } = useAlert();

  const handleDelete = (id: string, name: string) => {
    removeProduct(id);
    showAlert({ title: `"${name}" has been removed.`, alertType: "info" });
  };

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons
        name="cube-outline"
        size={72}
        color={colors.app_inactive_light_grey}
      />
      <AppText
        text="No products yet"
        weight="600"
        size={18}
        color={colors.app_light_grey}
        style={styles.emptyTitle}
      />
      <AppText
        text="Go to the Add tab to upload your first product"
        weight="400"
        size={14}
        color={colors.app_inactive_light_grey}
        style={styles.emptySubtitle}
      />
    </View>
  );

  const renderItem = ({ item }: { item: ProductProps }) => (
    <ProductCard item={item} onDelete={handleDelete} />
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <AppText
          text="My Products"
          weight="700"
          size={24}
          color={colors.app_dark_grey}
        />
        <View style={[styles.badge, atLimit && styles.badgeFull]}>
          <AppText
            text={`${products.length} / ${MAX_PRODUCTS}`}
            weight="700"
            size={13}
            color={atLimit ? colors.app_white : colors.app_dark_orange}
          />
        </View>
      </View>
      {atLimit && (
        <LimitBanner
          message="Product limit reached — remove one to add more."
          style={{ marginHorizontal: pixelSizeHorizontal(20) }}
        />
      )}
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={
          products.length === 0 ? styles.emptyList : styles.list
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.app_white },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: pixelSizeHorizontal(20),
    paddingTop: pixelSizeVertical(20),
    paddingBottom: pixelSizeVertical(12),
  },
  badge: {
    backgroundColor: colors.app_light_orange,
    borderRadius: 20,
    paddingHorizontal: pixelSizeHorizontal(12),
    paddingVertical: pixelSizeVertical(5),
  },
  badgeFull: { backgroundColor: colors.app_dark_orange },
  list: {
    paddingHorizontal: pixelSizeHorizontal(20),
    paddingBottom: pixelSizeVertical(24),
  },
  emptyList: { flex: 1 },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: pixelSizeHorizontal(40),
  },
  emptyTitle: { marginTop: pixelSizeVertical(16) },
  emptySubtitle: {
    marginTop: pixelSizeVertical(8),
    textAlign: "center",
    lineHeight: 20,
  },
});
