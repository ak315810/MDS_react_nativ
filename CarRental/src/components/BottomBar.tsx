import { Ionicons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { borderRadius, colors, spacing, typography } from '../constants/theme';

const items = [
    { href: '/', label: 'Home', icon: 'home' },
    { href: '/explore', label: 'Map', icon: 'map' },
    { href: '/bookings', label: 'Bookings', icon: 'calendar' },
    { href: '/account', label: 'Profile', icon: 'person' },
    ] as const;

const hiddenOn = ['/checkout', '/login'];

export function BottomBar() {
    const router = useRouter();
    const pathname = usePathname();
    const insets = useSafeAreaInsets();

    if (hiddenOn.includes(pathname)) return null;

    return (
        <View style={[styles.bar, { paddingBottom: insets.bottom + spacing.xs }]}>
        {items.map(({ href, label, icon }) => {
            const active = pathname === href;
            const color = active ? colors.turquoise : colors.textSecondary;
            return (
            <Pressable
                key={href}
                style={styles.item}
                accessibilityRole="tab"
                accessibilityLabel={label}
                accessibilityState={{ selected: active }}
                onPress={() => !active && router.dismissTo(href)}
            >
                <View style={[styles.pill, active && styles.activePill]}>
                <Ionicons name={active ? icon : `${icon}-outline`} size={22} color={color} />
                </View>
                <Text style={[styles.label, { color }, active && styles.activeLabel]}>{label}</Text>
            </Pressable>
            );
        })}
        </View>
    );
    }

const styles = StyleSheet.create({
    bar: {
        flexDirection: 'row',
        backgroundColor: colors.surface,
        borderTopWidth: 1,
        borderTopColor: colors.border,
        paddingTop: spacing.sm,
    },
    item: { flex: 1, alignItems: 'center' },
    pill: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: borderRadius.full },
    activePill: { backgroundColor: colors.turquoiseLight },
    label: { ...typography.caption, marginTop: 2 },
    activeLabel: { fontWeight: '700' },
    });