import { Href, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';
import { colors, spacing, typography } from '../constants/theme';
import { authService } from '../services/authService';

export default function LoginScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ redirect?: string }>();

  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const fromCheckout = /^\/checkout(\?|$)/.test(params.redirect ?? '');

  const handleSubmit = async () => {
    if (!email.trim() || !password) {
      Alert.alert('Missing details', 'Please enter your email and password.');
      return;
    }

    if (isRegisterMode && password !== confirmPassword) {
      Alert.alert('Password mismatch', 'Passwords do not match.');
      return;
    }

    try {
      setLoading(true);

      if (isRegisterMode) {
        await authService.register(email, password);
      } else {
        await authService.login(email, password);
      }

      if (fromCheckout) {
        router.replace(params.redirect as Href);
      } else {
        router.dismissTo('/account');
      }
    } catch (error) {
      Alert.alert(
        isRegisterMode ? 'Registration failed' : 'Login failed',
        error instanceof Error ? error.message : 'Something went wrong.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {isRegisterMode ? 'Create account' : 'Welcome back'}
      </Text>
      <Text style={styles.subtitle}>
        {isRegisterMode
          ? 'Sign up to book and manage your rentals'
          : 'Log in to your account'}
      </Text>

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />

      <Text style={styles.label}>Password</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      {isRegisterMode && (
        <>
          <Text style={styles.label}>Confirm Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Repeat your password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
          />
        </>
      )}

      <PrimaryButton
        title={
          loading
            ? isRegisterMode
              ? 'Creating account...'
              : 'Logging in...'
            : isRegisterMode
              ? 'Sign up'
              : 'Log in'
        }
        onPress={handleSubmit}
      />

      <Pressable
        style={styles.switchModeButton}
        onPress={() => {
          setIsRegisterMode((prev) => !prev);
          setConfirmPassword('');
        }}
      >
        <Text style={styles.switchModeText}>
          {isRegisterMode
            ? 'Already have an account? Log in'
            : "Don't have an account? Sign up"}
        </Text>
      </Pressable>
      {(!fromCheckout || !router.canGoBack()) && (
        <Pressable style={styles.switchModeButton} onPress={() => router.dismissTo('/')}>
          <Text style={styles.switchModeText}>
            {fromCheckout ? 'Back to home' : 'Continue as guest'}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: colors.surface,
    padding: spacing.lg,
  },
  title: {
    ...typography.h1,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.bodySecondary,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  label: {
    ...typography.bodyPrimary,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: spacing.md,
    marginBottom: spacing.md,
    color: colors.primary,
  },
  switchModeButton: {
    marginTop: spacing.md,
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  switchModeText: {
    ...typography.bodySecondary,
    color: colors.primary,
    textDecorationLine: 'underline',
  },
});