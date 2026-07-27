import { Text, View } from 'react-native';
const courses = ['DCIT 324 — Mobile Application Development — 3 credits', 'DCIT 305 — Database Fundamentals — 3 credits', 'DCIT 307 — Web Development — 3 credits', 'DCIT 313 — Software Engineering — 3 credits', 'MATH 223 — Discrete Mathematics — 3 credits'];
export default function Courses() { 
    return <View style={{ padding: 24, gap: 12 }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold' }}>My Courses</Text>
         {courses.map((course) => <Text key={course}>{course}</Text>)}
        </View>; }
