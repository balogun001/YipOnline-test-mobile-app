import {
    colors,
    pixelSizeHorizontal,
    pixelSizeVertical,
    widthPixel,
} from "@/components/common/GlobalStyles";
import AppText from "@/components/common/texts/AppText";
import React, { useEffect, useRef, useState } from "react";
import { Dimensions, StyleSheet, TouchableOpacity, View } from "react-native";
import * as Animatable from "react-native-animatable";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const screenWidth = Dimensions.get("window").width;

const bgColor: Record<AlertType, string> = {
  info: colors.app_dark_grey,
  success: colors.app_success_green,
  error: colors.app_error_red,
};

export const Alert = () => {
  const insets = useSafeAreaInsets();
  const [payload, setPayload] = useState<AlertProps | null>(null);
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    _showAlert = (p) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      setPayload(p);
      setVisible(true);
      timerRef.current = setTimeout(() => setVisible(false), 4500);
    };
    return () => {
      _showAlert = null;
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  if (!visible || !payload) return null;

  return (
    <View
      style={[styles.wrapper, { top: insets.top }]}
      pointerEvents="box-none"
    >
      <Animatable.View animation="bounceInDown" duration={1500}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => setVisible(false)}
          style={[
            styles.container,
            { backgroundColor: bgColor[payload.alertType] },
          ]}
        >
          <AppText
            text={payload.title}
            size={14}
            color={colors.app_white}
            weight="400"
            style={styles.msg}
          />
          <AppText
            text="✕"
            size={16}
            color={colors.app_white}
            weight="400"
            style={styles.dismiss}
          />
        </TouchableOpacity>
      </Animatable.View>
    </View>
  );
};

let _showAlert: ((props: AlertProps) => void) | null = null;

const useAlert = () => {
  const showAlert = (props: AlertProps) => {
    _showAlert?.(props);
  };
  return { showAlert };
};

export default useAlert;

type AlertType = "info" | "success" | "error";

interface AlertProps {
  title: string;
  alertType: AlertType;
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    top: 0,
    width: screenWidth,
    paddingHorizontal: pixelSizeHorizontal(20),
    zIndex: 999,
  },
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: pixelSizeVertical(12),
    paddingHorizontal: pixelSizeHorizontal(16),
    borderRadius: 40,
    marginTop: pixelSizeVertical(8),
  },
  msg: {
    flex: 1,
    width: widthPixel(270),
  },
  dismiss: {
    marginLeft: pixelSizeHorizontal(10),
  },
});
