import { Button, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { events } from '../../../data';

export default function EventDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const event = events.find((item) => item.id === id);

  if (!event) return 
   <View style={{ padding: 24 }}>
    <Text>Event not found.</Text>
    </View>;
    
  return <View style={{ padding: 24, gap: 12 }}>
    <Text style={{ fontSize: 24, fontWeight: 'bold' }}>{event.title}</Text>
    <Text>Date: {event.date}</Text>
    <Text>{event.description}</Text>
    <Button title="Back to Feed" onPress={() => router.back()} />
  </View>;
}
