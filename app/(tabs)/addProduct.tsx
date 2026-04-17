import Button from "@/components/common/buttons/Button";
import {
  colors,
  pixelSizeHorizontal,
  pixelSizeVertical,
} from "@/components/common/GlobalStyles";
import AppTextInput from "@/components/common/inputs/AppTextInput";
import UploadImagePicker from "@/components/common/inputs/UploadImagePicker";
import Loader from "@/components/common/loader/Loader";
import AppText from "@/components/common/texts/AppText";
import LimitBanner from "@/components/LimitBanner";
import useAlert from "@/hooks/useAlert";
import { MAX_PRODUCTS, useProductStore } from "@/store/product-store";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function AddProductScreen() {
  const insets = useSafeAreaInsets();

  const { products, addProduct } = useProductStore();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [nameError, setNameError] = useState("");
  const [priceError, setPriceError] = useState("");
  const [loading, setLoading] = useState(false);
  const { showAlert } = useAlert();

  const atLimit = products.length >= MAX_PRODUCTS;

  const validate = () => {
    let valid = true;
    if (!name.trim()) {
      setNameError("Product name is required.");
      valid = false;
    } else {
      setNameError("");
    }
    if (!price.trim()) {
      setPriceError("Price is required.");
      valid = false;
    } else if (isNaN(Number(price)) || Number(price) <= 0) {
      setPriceError("Enter a valid price (e.g. 9.99).");
      valid = false;
    } else {
      setPriceError("");
    }
    return valid;
  };

  const handleSubmit = async () => {
    if (atLimit) {
      showAlert({
        title: `You can only add up to ${MAX_PRODUCTS} products. Please remove one before adding a new one.`,
        alertType: "error",
      });
      return;
    }
    if (!validate()) return;

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    const success = addProduct({
      name: name.trim(),
      price: parseFloat(price).toFixed(2),
      photo,
    });

    setLoading(false);

    if (success) {
      const remaining = MAX_PRODUCTS - (products.length + 1);
      setName("");
      setPrice("");
      setPhoto(null);
      if (remaining === 0) {
        showAlert({
          title:
            "Product added successfully! You have reached the 5-product limit.",
          alertType: "success",
        });
      } else {
        showAlert({
          title: `Product added! You can add ${remaining} more product${remaining === 1 ? "" : "s"}.`,
          alertType: "success",
        });
      }
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Loader loading={loading} message="Adding product..." />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <AppText
              text="Add Product"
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
              message="You've reached the 5-product limit. Remove a product first."
              icon="lock-closed-outline"
            />
          )}

          <View style={styles.form}>
            <UploadImagePicker
              photo={photo}
              onPhotoChange={setPhoto}
              disabled={atLimit}
            />

            <AppTextInput
              label="Product Name *"
              value={name}
              setValue={(v) => {
                setName(v);
                if (nameError) setNameError("");
              }}
              placeholder="e.g. Wireless Headphones"
              maxLength={60}
              error={!!nameError}
              errormsg={nameError}
              Icon={
                <Ionicons
                  name="pricetag-outline"
                  size={18}
                  color={colors.app_inactive_semi_dark_grey}
                />
              }
            />

            <AppTextInput
              label="Price NGN) *"
              value={price}
              setValue={(v) => {
                setPrice(v);
                if (priceError) setPriceError("");
              }}
              placeholder="e.g. 29.99"
              keyboardType="decimal-pad"
              maxLength={10}
              error={!!priceError}
              errormsg={priceError}
              Icon={
                <Ionicons
                  name="cash-outline"
                  size={18}
                  color={colors.app_inactive_semi_dark_grey}
                />
              }
            />

            <Button
              text={atLimit ? "Limit Reached" : "Add Product"}
              bgColor={colors.app_dark_orange}
              color={colors.app_white}
              inactive={atLimit}
              onPress={handleSubmit}
              icon={
                <Ionicons
                  name={atLimit ? "lock-closed-outline" : "add-circle-outline"}
                  size={20}
                  color={colors.app_white}
                />
              }
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.app_white },
  scroll: {
    paddingHorizontal: pixelSizeHorizontal(20),
    paddingBottom: pixelSizeVertical(40),
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: pixelSizeVertical(20),
    paddingBottom: pixelSizeVertical(16),
  },
  form: {
    gap: pixelSizeVertical(20),
  },
  badge: {
    backgroundColor: colors.app_light_orange,
    borderRadius: 20,
    paddingHorizontal: pixelSizeHorizontal(12),
    paddingVertical: pixelSizeVertical(5),
  },
  badgeFull: { backgroundColor: colors.app_dark_orange },
  bannerIcon: { marginRight: 8 },
});
