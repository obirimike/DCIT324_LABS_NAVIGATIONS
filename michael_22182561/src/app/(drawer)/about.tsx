import { Text, View } from 'react-native';
export default function About() {
  return <View style={{ padding: 24, gap: 12 }}>
    <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Campus Connect</Text>
    <Text>A simple app for UG students.</Text>
    <Text>Name: Michael</Text>
    <Text>Student ID: 22182561</Text>
  </View>;
}
