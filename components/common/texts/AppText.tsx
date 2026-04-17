import { fontPixel, getFontFamily } from "@/components/common/GlobalStyles";
import React from "react";
import { StyleSheet, Text, TextStyle } from "react-native";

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
  text: string | number;
  style?: TextStyle | TextStyle[];
  width?: any;
  numberOfLines?: number;
  weight: FontWeight;
};

const AppText = ({
  color,
  size,
  text,
  style,
  numberOfLines,
  weight,
  width,
}: Props) => {
  const dynamicStyles = StyleSheet.create({
    txt: {
      color: color,
      fontSize: fontPixel(size || 14),
      fontFamily: getFontFamily(weight),
      width: width,
    },
  });
  const combinedStyles = [dynamicStyles.txt, style];
  return (
    <Text numberOfLines={numberOfLines} style={combinedStyles}>
      {text}
    </Text>
  );
};
export default AppText;
