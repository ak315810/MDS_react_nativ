import { ScrollView, StyleSheet } from 'react-native';
import { PolicySummary } from '../components/PolicySummary';
import { colors, spacing } from '../constants/theme';

export default function PoliciesScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <PolicySummary />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.surface },
  content: { padding: spacing.md },
});