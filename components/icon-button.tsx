import { View, Text,StyleSheet, Pressable } from 'react-native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

type Props = {
    icon: keyof typeof MaterialIcons.glyphMap;
    label: string;
    onPress?: () => void;
}
const IconButton = ({icon, label, onPress}: Props) => {
  return (
    <View style={styles.iconButton}>
      <Pressable onPress={onPress}>
        <MaterialIcons name={icon} size={36} color="#25292e" />
      </Pressable>
      <Text style={styles.iconButtonLabel}>{label}</Text>
    </View>
  )
}

export default IconButton


const styles = StyleSheet.create({
  iconButton: {
    justifyContent: "center",
    alignItems: "center",
  },
  iconButtonLabel: {
    color: "#fff",
    marginTop: 12,
  },
});