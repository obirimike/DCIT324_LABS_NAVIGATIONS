import { Button, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useProfile } from '../../profile-context';

export default function Profile() {
  const { profile } = useProfile();
  return <View style={{ padding: 24, gap: 12 }}>
    <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Profile</Text>
  <Text>Name: {profile.name}</Text>
  <Text>Index Number: 22182561</Text>
  <Text>Programme: {profile.programme}</Text>
  <Text>Level: 300</Text>
  <Text>Bio: {profile.bio}</Text>
  <Button title="Edit Profile" onPress={() => router.push('/edit-profile')} />
  </View>;
}
