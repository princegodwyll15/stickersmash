import { Image } from "expo-image";
import React from "react";
import { ImageSourcePropType, StyleSheet, View } from "react-native";

type Props = {
  imgSrc: ImageSourcePropType;
  selectedImage?: string;
};

export default function ImageView({ imgSrc, selectedImage }: Props) {
  const imageSource = selectedImage ? { uri: selectedImage } : imgSrc;
  return (
    <View>
      <Image source={imageSource} style={styles.image} />
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    width: 320,
    height: 440,
    borderRadius: 18,
  },
});
