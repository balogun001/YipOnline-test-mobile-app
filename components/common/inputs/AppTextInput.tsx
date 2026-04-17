import {
  colors,
  fontPixel,
  heightPixel,
  pixelSizeHorizontal,
  pixelSizeVertical,
} from "@/components/common/GlobalStyles";
import React, { ReactNode, useState } from "react";
import { StyleSheet, TextInput, View, ViewStyle } from "react-native";
import AppText from "../texts/AppText";

type Props = {
  value: string;
  setValue: (value: string) => void;
  placeholder?: string;
  textAlignVertical?: string;
  height?: number;
  keyboardType?: any;
  error?: boolean;
  multiline?: boolean;
  errormsg?: string;
  label: string;
  labelcolor?: string;
  Icon?: ReactNode;
  maxLength?: number;
  showCountryCode?: boolean;
  style?: ViewStyle | ViewStyle[];
};
const AppTextInput = ({
  value,
  setValue,
  placeholder,
  height,
  keyboardType,
  label,
  multiline,
  labelcolor,
  Icon,
  maxLength,
  showCountryCode,
  style,
  error,
  errormsg,
}: Props) => {
  const [isFocused, setIsFocused] = useState(false);
  const styles = StyleSheet.create({
    container: {
      borderColor: error
        ? colors.app_error_red
        : isFocused
          ? colors.app_dark_orange
          : colors.app_inactive_semi_dark_grey,
      borderWidth: isFocused ? 1 : 1,
      borderRadius: 8,
      height: heightPixel(height || 58),
      paddingHorizontal: pixelSizeHorizontal(12),
      color: colors.app_inactive_semi_dark_grey,
      fontFamily: "Nunito-Regular",
      fontSize: fontPixel(16),
      flexDirection: "row",
      alignItems: "center",
    },
    input: {
      flexGrow: 1,
    },
    label: {
      marginBottom: pixelSizeVertical(-10),
      color: labelcolor
        ? labelcolor
        : error
          ? colors.app_error_red
          : isFocused
            ? colors.app_dark_orange
            : colors.app_inactive_semi_dark_grey,
      backgroundColor: colors.app_white,
      alignSelf: "flex-start",
      marginLeft: pixelSizeHorizontal(10),
      paddingHorizontal: pixelSizeHorizontal(5),
      zIndex: 1,
    },
    icon: {
      marginRight: pixelSizeHorizontal(3),
    },
    countrycode: {
      paddingHorizontal: pixelSizeHorizontal(5),
      borderRightWidth: 0.5,
      marginRight: pixelSizeHorizontal(7),
    },
  });

  return (
    <View style={style}>
      {label && (
        <AppText text={label} size={14} weight="500" style={styles.label} />
      )}
      <View style={styles.container}>
        {Icon && <View style={styles.icon}>{Icon}</View>}
        {showCountryCode && (
          <View>
            <AppText
              text="+234"
              size={16}
              weight="500"
              style={styles.countrycode}
            />
          </View>
        )}

        <TextInput
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          onChangeText={(val) => setValue(val)}
          value={value}
          placeholderTextColor={colors.app_inactive_semi_dark_grey}
          returnKeyType="done"
          keyboardType={keyboardType || "default"}
          multiline={multiline ? multiline : false}
          maxLength={maxLength}
          style={styles.input}
        />
      </View>
      {error && errormsg ? (
        <AppText
          text={errormsg}
          size={12}
          weight="400"
          color={colors.app_error_red}
          style={{
            marginTop: pixelSizeVertical(4),
            marginLeft: pixelSizeHorizontal(4),
          }}
        />
      ) : null}
    </View>
  );
};

export default AppTextInput;
