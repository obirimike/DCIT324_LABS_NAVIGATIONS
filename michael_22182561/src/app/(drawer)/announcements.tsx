import { Text, View } from 'react-native';

const items = [
  'Registration opens — Aug 1: Register your courses early.',
  'Mid-semester exams — Sep 15: Check the timetable.',
  'Main SRC celebration — Sep 5 : Embrace yourself for the upcoming SRC week celebration! .',
  'Student election — Aug 3: Voting will be taken online.',
  'Vacation begins — Sep 23: Have a safe break.',
];

export default function Announcements() {
  return <View style={{ padding: 24, gap: 14 }}>
    <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Announcements</Text>
    {items.map((item) => <Text key={item}>{item}</Text>)}
    </View>;
}
