import {
  colors,
  pixelSizeHorizontal,
  pixelSizeVertical,
  widthPixel,
} from "@/components/common/GlobalStyles";
import AppText from "@/components/common/texts/AppText";
import { ProductProps } from "@/store/types";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";

type Props = {
  item: ProductProps;
  onDelete: (id: string, name: string) => void;
};

const ProductCard = ({ item, onDelete }: Props) => {
  return (
    <View style={styles.card}>
      {item.photo ? (
        <Image source={{ uri: item.photo }} style={styles.photo} />
      ) : (
        <View style={[styles.photo, styles.photoPlaceholder]}>
          <Ionicons
            name="image-outline"
            size={28}
            color={colors.app_inactive_light_grey}
          />
        </View>
      )}
      <View style={styles.cardInfo}>
        <AppText
          text={item.name}
          weight="600"
          size={15}
          color={colors.app_dark_grey}
          numberOfLines={1}
        />
        <AppText
          text={`$${item.price}`}
          weight="700"
          size={17}
          color={colors.app_dark_orange}
          style={styles.priceText}
        />
      </View>
      <TouchableOpacity
        onPress={() => onDelete(item.id, item.name)}
        style={styles.deleteBtn}
        activeOpacity={0.7}
      >
        <Ionicons name="trash-outline" size={20} color={colors.app_error_red} />
      </TouchableOpacity>
    </View>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.app_white,
    borderRadius: 14,
    marginBottom: pixelSizeVertical(12),
    padding: pixelSizeHorizontal(12),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  photo: {
    width: widthPixel(70),
    height: widthPixel(70),
    borderRadius: 10,
  },
  photoPlaceholder: {
    backgroundColor: colors.app_very_light_grey,
    justifyContent: "center",
    alignItems: "center",
  },
  cardInfo: {
    flex: 1,
    paddingHorizontal: pixelSizeHorizontal(14),
  },
  priceText: { marginTop: pixelSizeVertical(4) },
  deleteBtn: {
    padding: pixelSizeHorizontal(8),
  },
});
