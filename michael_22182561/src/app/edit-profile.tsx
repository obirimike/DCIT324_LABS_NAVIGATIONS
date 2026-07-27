import { Button, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useState } from 'react';
import { useProfile } from './profile-context';

export default function EditProfileScreen() {
  const { profile, setProfile } = useProfile();
  const [name, setName] = useState(profile.name);
  const [bio, setBio] = useState(profile.bio);
  const [programme, setProgramme] = useState(profile.programme);

  function saveProfile() {
    setProfile({ name, bio, programme });
    router.back();
  }

  return (
    <View style={{ padding: 24, gap: 12 }}>
      <Text>Name</Text><TextInput value={name} onChangeText={setName} style={{ borderWidth: 1, padding: 8 }} />
      <Text>Bio</Text><TextInput value={bio} onChangeText={setBio} style={{ borderWidth: 1, padding: 8 }} />
      <Text>Programme</Text><TextInput value={programme} onChangeText={setProgramme} style={{ borderWidth: 1, padding: 8 }} />
      <Button title="Save" onPress={saveProfile} />
    </View>
  );
}
