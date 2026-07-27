import { Button, Text, View } from 'react-native';
import { router } from 'expo-router';

export default function WelcomeScreen() {
  return (
    <View style={{ padding: 24, gap: 16 }}>
      <Text style={{ fontSize: 28, fontWeight: 'bold' }}>Campus Connect</Text>
      <Text>Your simple student companion.</Text>
      <Button title="Get Started" onPress={() => router.replace('/(drawer)/(tabs)/home')} />
    </View>
  );
}
