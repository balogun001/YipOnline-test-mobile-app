import { colors } from "@/components/common/GlobalStyles";
import AppText from "@/components/common/texts/AppText";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Modal,
    StatusBar,
    StyleSheet,
    View,
} from "react-native";

const Loader = ({ loading = false, message = "" }) => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (loading) {
      setShow(true);
    } else {
      setShow(false);
    }
  }, [loading]);

  return (
    <>
      {show && (
        <StatusBar
          translucent={false}
          backgroundColor={colors.app_opacity}
          barStyle="dark-content"
          networkActivityIndicatorVisible={true}
        />
      )}
      {
        <Modal
          visible={show}
          onRequestClose={() => setShow(false)}
          transparent
          animated
          animationType="fade"
        >
          <View style={styles.modal}>
            <ActivityIndicator size="large" color={colors.app_dark_orange} />
            <AppText
              text={message}
              size={16}
              color={colors.app_dark_orange}
              weight="500"
              style={styles.txt}
            />
          </View>
        </Modal>
      }
    </>
  );
};

export default Loader;

const styles = StyleSheet.create({
  modal: {
    backgroundColor: colors.app_opacity,
    position: "absolute",
    height: "100%",
    width: "100%",
    justifyContent: "center",
    zIndex: 1000,
    alignItems: "center",
  },
  icon: {
    width: 140,
    height: 140,
  },
  txt: {
    textAlign: "center",
  },
});
