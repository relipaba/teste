import { useState } from 'react'
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { supabase } from './service/supabsae';

export default function App() {
  const [newTitle, setNewTitle ] = useState('')
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Text style={styles.title}>Minha Todo List</Text>
      <View style={styles.title}>
        <TextInput
          placeholder='Nova Tarefa'
          accessibilityValue={newTitle}
          onChangeText={setNewTitle}
          style={styles.input}
        />
      </View>
    </View>
  );
}
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: "bold",
  },
  form: {
    flexDirection: "row",
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    padding: 10,
    marginRight: 10,
  },
  todoContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  todoTextContainer: {
    flex: 1,
  },
  todo: {
    fontSize: 18,
  },
  completed: {
    textDecorationLine: "line-through",
    color: "green",
  },
  delete: {
    fontSize: 18,
  },
});