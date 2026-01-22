import { Background } from "@react-navigation/elements";
import { View , Text , Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function App(){

    const router = useRouter()

return (


<View style={styles.container}>
    <Text style={{fontWeight:"800" , fontSize:20 , color:"#00FF7F"}}>Home</Text>
    <Text style={{marginBottom:5 , color:"#00FA9A"}}>Welcome to Hazbin calculate</Text>
    <Button   title="Next page" onPress={() => router.navigate('/square')} />

</View>




)

}

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:"#FFF5EE",
        justifyContent:"center",
        alignItems:"center"
    },
    mainTitle:{
        fontSize:20,
        fontWeight:"700"

    }

})
