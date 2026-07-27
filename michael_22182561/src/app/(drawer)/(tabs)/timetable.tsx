import { Text, View } from 'react-native';
const classes = ['Monday, 8:00 AM — DCIT 324 — JQB 24', 'Monday, 1:00 PM — DCIT 305 — NB3 3', 'Tuesday, 10:00 AM — DCIT 307 — JQB 19', 'Wednesday, 9:00 AM — DCIT 313 — NNB1 1', 'Thursday, 11:00 AM — MATH 223 — KAB'];
export default function Timetable() { 
    return <View style={{ padding: 24, gap: 12 }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Timetable</Text>
        {classes.map((item) => <Text key={item}>{item}</Text>)}
    </View>; }
