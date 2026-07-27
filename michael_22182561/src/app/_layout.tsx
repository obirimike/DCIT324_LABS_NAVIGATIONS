import { Stack } from 'expo-router';
import { ProfileProvider } from './profile-context';

export default function RootLayout() {
  return (
    <ProfileProvider>
      <Stack>
        <Stack.Screen name="welcome" options={{ title: 'Campus Connect' }} />
        <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
        <Stack.Screen name="edit-profile" options={{ title: 'Edit Profile' }} />
      </Stack>
    </ProfileProvider>
  );
}
