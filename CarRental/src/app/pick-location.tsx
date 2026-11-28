import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';
import { colors, spacing } from '../constants/theme';
import { useBooking } from '../context/BookingContext';

const cities = ['Copenhagen', 'Aarhus', 'Odense', 'Aalborg', 'Esbjerg'];

export default function PickLocationScreen() {
    const router = useRouter();
    const { startDate, endDate, setBookingDetails } = useBooking();

    return (
        <View style={styles.container}>
        {cities.map((city) => (
            <PrimaryButton
            key={city}
            title={city}
            onPress={() => {
                setBookingDetails(city, startDate, endDate);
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