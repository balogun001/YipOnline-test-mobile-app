import {
    colors,
    heightPixel,
    pixelSizeVertical,
} from "@/components/common/GlobalStyles";
import AppText from "@/components/common/texts/AppText";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import React from "react";
import { Alert, Image, StyleSheet, TouchableOpacity, View } from "react-native";

type Props = {
  photo: string | null;
  onPhotoChange: (uri: string | null) => void;
  disabled?: boolean;
};

const UploadImagePicker = ({ photo, onPhotoChange, disabled }: Props) => {
  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission Required",
        "Please allow access to your photo library to select a product image.",
      );
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      onPhotoChange(result.assets[0].uri);
    }
  };

  return (
    <TouchableOpacity
      style={[styles.photoPicker, disabled && styles.disabledPicker]}
      onPress={disabled ? undefined : pickImage}
      activeOpacity={disabled ? 1 : 0.7}
    >
      {photo ? (
        <>
          <Image source={{ uri: photo }} style={styles.photoPreview} />
          <View style={styles.photoOverlay}>
            <Ionicons
              name="camera-outline"
              size={22}
              color={colors.app_white}
            />
            <AppText
              text="Change photo"
              weight="500"
              size={12}
              color={colors.app_white}
              style={styles.changePhotoText}
            />
          </View>
        </>
      ) : (
        <View style={styles.photoEmpty}>
          <Ionicons
            name="camera-outline"
            size={40}
            color={
              disabled ? colors.app_inactive_light_grey : colors.app_dark_orange
            }
          />
          <AppText
            text="Tap to add a photo"
            weight="500"
            size={14}
            color={
              disabled ? colors.app_inactive_light_grey : colors.app_light_grey
            }
            style={styles.photoHint}
          />
          <AppText
            text="Optional"
            weight="400"
            size={12}
            color={colors.app_inactive_light_grey}
          />
        </View>
      )}
    </TouchableOpacity>
  );
};

export default UploadImagePicker;

const styles = StyleSheet.create({
  photoPicker: {
    height: heightPixel(200),
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.app_dark_orange,
    borderStyle: "dashed",
    overflow: "hidden",
    marginBottom: pixelSizeVertical(24),
  },
  disabledPicker: {
    borderColor: colors.app_inactive_light_grey,
  },
  photoPreview: { width: "100%", height: "100%" },
  photoOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    alignItems: "center",
  },
  changePhotoText: { marginTop: 4 },
  photoEmpty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  photoHint: { marginTop: pixelSizeVertical(8), marginBottom: 4 },
});
