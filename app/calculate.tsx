import { View , Text , Button, StyleSheet , TextInput } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";

export default function Square() {
  const router = useRouter()
  const [liter, setLiter] = useState("")
  const [gallon, setGallon] = useState(0)

  function convertToGallon() {
    const result = Number(liter) / 3.785
    setGallon(result)
  }

  return (
    <View style={styles.container}>
      <Text style={{fontWeight:"800", fontSize:20, color:"#FF0033"}}>
        แปลงลิตรเป็นแกลลอน (US)
      </Text>

      <Button title="Return to Home" onPress={() => router.navigate('/')} />

      <Text style={{fontWeight:"600", color:"#FF0066", marginVertical:10}}>
        {liter} ลิตร = {gallon.toFixed(3)} แกลลอน
      </Text>

     <TextInput
  style={styles.textInput}
  placeholder="กรอกลิตร"
  keyboardType="decimal-pad"
  value={liter}
  onChangeText={(text) => {
    // อนุญาตเฉพาะตัวเลขและจุดทศนิยม
    const numericText = text.replace(/[^0-9.]/g, "")
    setLiter(numericText)
  }}
/>

      <Button title="แปลง" onPress={convertToGallon} />
    </View>
     
  )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:"#FFE4E1",
        justifyContent:"center",
        alignItems:"center",
        gap: 20
    },
    mainTitle:{
        fontSize:20,
        fontWeight:"800"

    },
    textInput:{
        borderWidth: 1,
        width:"80%",
        borderColor:"#CD5C5C"
        
    
  }
})