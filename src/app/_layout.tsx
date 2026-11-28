import { Stack } from 'expo-router';
import { AuthProvider } from '../state/AuthContext';

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="auth/sign-in" options={{ title: 'Sign In' }} />
        <Stack.Screen name="auth/sign-up" options={{ title: 'Sign Up' }} />
        <Stack.Screen name="substance/[id]" options={{ title: 'Substance' }} />
      </Stack>
    </AuthProvider>
  );
}
