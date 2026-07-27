import { Text, View } from 'react-native';
export default function Help() {
  return <View style={{ padding: 24, gap: 14 }}><Text style={{ fontSize: 24, fontWeight: 'bold' }}>Help & Support</Text><Text>Q: How do I register courses?{'\n'}A: Use the student portal during registration.</Text><Text>Q: Where is the library?{'\n'}A: It is at the central campus.</Text><Text>Q: Who can help with fees?{'\n'}A: Contact the finance office.</Text></View>;
}
