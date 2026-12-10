import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';
import { colors, spacing } from '../constants/theme';
import { useBooking } from '../context/BookingContext';
import { cities } from '../services/locations';

export default function PickLocationScreen() {
    const router = useRouter();
    const { startDate, endDate, setBookingDetails } = useBooking();

    return (
        <View style={styles.container}>
        {cities.map(({ name }) => (
            <PrimaryButton
            key={name}
            title={name}
            onPress={() => {
                setBookingDetails(name, startDate, endDate);
                router.back();
            }}
            />
        ))}
        </View>
    );
    }

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.surface, padding: spacing.md, rowGap: spacing.sm },
    });