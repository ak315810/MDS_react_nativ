import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';
import { colors, spacing, typography } from '../constants/theme';
import { authService } from '../services/authService';

export default function AccountScreen() {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      authService.getCurrentUser().then((user) => setEmail(user?.email ?? null));
    }, [])
  );

  const logout = async () => {
    await authService.logout();
    setEmail(null);
    router.replace('/login');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{email ?? 'Guest'}</Text>
      <PrimaryButton title="My bookings" onPress={() => router.dismissTo('/bookings')} />
      <PrimaryButton title="Terms and policies" onPress={() => router.push('/policies')} />
      {email && <PrimaryButton title="Log out" onPress={logout} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.surface, padding: spacing.md, rowGap: spacing.sm },
  title: { ...typography.h1, color: colors.primary, marginBottom: spacing.sm },
});