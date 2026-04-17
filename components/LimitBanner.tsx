import {
  colors,
  pixelSizeHorizontal,
  pixelSizeVertical,
} from "@/components/common/GlobalStyles";
import AppText from "@/components/common/texts/AppText";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View, ViewStyle } from "react-native";

type Props = {
  message: string;
  icon?: React.ComponentProps<typeof Ionicons>["name"];
  style?: ViewStyle | ViewStyle[];
};

const LimitBanner = ({ message, icon = "warning-outline", style }: Props) => {
  return (
    <View style={[styles.banner, style]}>
      <Ionicons
        name={icon}
        size={16}
        color={colors.app_white}
        style={styles.icon}
      />
      <AppText text={message} weight="500" size={13} color={colors.app_white} />
    </View>
  );
};

export default LimitBanner;

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.app_dark_orange,
    borderRadius: 10,
    paddingHorizontal: pixelSizeHorizontal(14),
    paddingVertical: pixelSizeVertical(10),
    marginBottom: pixelSizeVertical(10),
  },
  icon: { marginRight: 8 },
});
