import {
  colors,
  heightPixel,
  pixelSizeHorizontal,
} from "@/components/common/GlobalStyles";
import AppText from "@/components/common/texts/AppText";
import React, { ReactNode } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

type FontWeight =
  | "normal"
  | "bold"
  | "100"
  | "200"
  | "300"
  | "400"
  | "500"
  | "600"
  | "700"
  | "800"
  | "900";

type Props = {
  color?: string;
  size?: number;
  text: string;
  weight?: any;
  style?: any;
  width?: any;
  height?: number;
  bgColor: string;
  fontSize?: number;
  fontWeight?: FontWeight;
  inactive?: boolean;
  borderWidth?: number;
  borderColor?: string;
  onPress?: any;
  icon?: ReactNode;
};

const Button = ({
  text,
  height,
  width,
  bgColor,
  fontSize,
  color,
  fontWeight,
  onPress,
  inactive,
  borderWidth,
  borderColor,
  style,
  icon,
}: Props) => {
  const styles = StyleSheet.create({
    container: {
      height: heightPixel(height || 60),
      backgroundColor: inactive ? colors.app_inactive_semi_dark_grey : bgColor,
      borderRadius: 56,
      width: width || "100%",
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: pixelSizeHorizontal(20),
      borderWidth: borderWidth ? borderWidth : 0,
      borderColor: borderColor ? borderColor : "transparent",
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
    },
  });
  return (
    <TouchableOpacity
      activeOpacity={0.3}
      onPress={inactive ? null : onPress}
      style={[styles.container, style]}
    >
      <View style={styles.row}>
        {icon}
        <AppText
          text={text}
          size={fontSize || 16}
          color={inactive ? colors.app_white : color}
          weight={fontWeight || "400"}
        />
      </View>
    </TouchableOpacity>
  );
};

export default Button;
