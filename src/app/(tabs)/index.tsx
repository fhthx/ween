import { View, Text, StyleSheet } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '../../state/AuthContext';
import { Card } from '../../components/ui/Card';

export default function HomeScreen() {
  const { user, initializing } = useAuth();

  if (initializing) return null;
  if (!user) return <Redirect href="/auth/sign-in" />;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Today</Text>
      <Card>
        <Text>No substances logged yet.</Text>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  title: { fontSize: 24, fontWeight: '700' },
});
