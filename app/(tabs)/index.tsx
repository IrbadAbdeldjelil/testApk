import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from "react-native";

export default function App() {
  return (

     <View style = {styles.container}>
        <Text> Hello, my best one</Text>
        <StatusBar style='auto'/>
     </View>

  );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: 'afee',
      alignItems: 'center',
      justifyContent: 'center'
    }

})