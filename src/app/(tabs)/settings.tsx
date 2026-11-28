import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '../../state/AuthContext';
import { signOut } from '../../firebase/auth';
import { Button } from '../../components/ui/Button';

export default function SettingsScreen() {
  const { user } = useAuth();

  async function handleSignOut() {
    await signOut();
    router.replace('/auth/sign-in');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <Text>{user?.email}</Text>
      <Button label="Sign Out" onPress={handleSignOut} variant="secondary" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  title: { fontSize: 24, fontWeight: '700' },
});
