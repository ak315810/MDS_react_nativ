import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/theme';

export default function BookingFailedScreen() {
  return (
    <View style={styles.container}>
      <Text>Booking Failed</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
});