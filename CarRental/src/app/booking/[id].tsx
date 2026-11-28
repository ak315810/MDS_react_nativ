import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text } from 'react-native';
import { PrimaryButton } from '../../components/PrimaryButton';
import { SyncBadge } from '../../components/SyncBadge';
import { colors, spacing, typography } from '../../constants/theme';
import { useSyncStatus } from '../../hooks/useSyncStatus';
import { toBadgeStatus } from '../../services/bookingStatus';
import { Car } from '../../services/mockCars';
import { formatDkk } from '../../services/priceCalculator';
import { getCachedCars } from '../../services/storageService';
import { canCancel, cancelQueueItem } from '../../services/syncQueue';

export default function BookingDetailsScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { queue, loading, refreshQueue } = useSyncStatus();
    const [cars, setCars] = useState<Car[]>([]);
    const [asking, setAsking] = useState(false);

    useEffect(() => {
        getCachedCars().then(setCars);
    }, []);

    if (loading) return <ActivityIndicator size="large" color={colors.turquoise} />;

    const item = queue.find((i) => i.queueId === id);
    if (!item) return <Text style={styles.line}>Booking not found.</Text>;

    const data = item.bookingData;
    const car = cars.find((c) => c.vehicleId === data.vehicleId);

    const cancel = async () => {
        await cancelQueueItem(item.queueId);
        await refreshQueue();
        setAsking(false);
    };

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        <Text style={styles.title}>{car ? `${car.brand} ${car.model}` : 'Car'}</Text>
        <SyncBadge status={toBadgeStatus(item.syncStatus)} />
        {item.referenceCode && <Text style={styles.line}>Reference: {item.referenceCode}</Text>}
        <Text style={styles.line}>Pick-up location: {data.locationId}</Text>
        <Text style={styles.line}>Dates: {data.startDate} to {data.endDate}</Text>
        <Text style={styles.line}>Total: {formatDkk(data.totalPrice)}</Text>
        <Text style={styles.line}>Payment: {data.payment.paymentMethod.replace('_', ' ')} (simulated)</Text>
        {item.errorMessage && <Text style={styles.line}>{item.errorMessage}</Text>}

        {canCancel(item) &&
            (asking ? (
            <>
                <Text style={styles.warning}>Cancel this booking? This cannot be undone.</Text>
                <PrimaryButton title="Yes, cancel it" onPress={cancel} />
                <PrimaryButton title="Keep booking" onPress={() => setAsking(false)} />
            </>
            ) : (
            <PrimaryButton title="Cancel booking" onPress={() => setAsking(true)} />
            ))}
        </ScrollView>
    );
    }

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.surface },
    content: { padding: spacing.md, rowGap: spacing.sm },
    title: { ...typography.h1, color: colors.primary },
    line: { ...typography.bodyPrimary, color: colors.textSecondary },
    warning: { ...typography.bodyPrimary, color: colors.red, marginTop: spacing.md },
    });