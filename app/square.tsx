import { Background } from "@react-navigation/elements";
import { View , Text , Button, StyleSheet , TextInput } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";

export default function square(){
    const router = useRouter()
    const [width, setWidth] = useState("")
    const [length, setLength] = useState("")
    const [area, setArea] = useState(0)

    function calSquare() {
  const w = Number(width)
  const l = Number(length)

  if (isNaN(w) || isNaN(l)) {
    setArea(0)
    return
  }

  setArea(w * l)
}
return (


<View style={styles.container}>
    
    <Text style={{fontWeight:"800" , fontSize:20 , color:"#A52A2A"}}>คำนวณพื้นที่สี่เหลี่ยม</Text>
     <Button title="Return to home" onPress={() => router.navigate('/')}  />

    <Button title="Next page" onPress={() => router.navigate('/calculate')}  />
        
        <Text style={{fontWeight:"500" , color:"#B22222"}}> กว้าง  {width} ซม. ยาว {length} ซม. พื้นที่คือ {area} ตร.ซม.</Text>

        <TextInput
  style={styles.textInput}
  placeholder="กรอกความกว้าง"
  keyboardType="decimal-pad"
  value={width}
  onChangeText={setWidth}
/>

<TextInput
  style={styles.textInput}
  placeholder="กรอกความยาว"
  keyboardType="decimal-pad"
  value={length}
  onChangeText={setLength}
/>
        <Button title="คำนวณ" onPress={() => calSquare()} />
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
