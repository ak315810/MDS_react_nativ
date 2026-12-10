import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/theme';

export default function BookingQueuedScreen() {
  return (
    <View style={styles.container}>
      <Text>Booking Queued</Text>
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