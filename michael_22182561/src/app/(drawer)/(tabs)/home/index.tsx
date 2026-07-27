import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { events } from '../../../data';

export default function Feed() {
  return <View style={{ padding: 24, gap: 14 }}>
    <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Campus Feed</Text>{events.map((event) => <Pressable key={event.id} onPress={() => router.push(`/(drawer)/(tabs)/home/${event.id}`)}>
    <Text style={{ fontWeight: 'bold' }}>{event.title}</Text>
    <Text>{event.date}</Text>
    </Pressable>)}
    </View>;
}
