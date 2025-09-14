import {View, Text, StyleSheet, StatusBar, Platform, TouchableOpacity} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";

export default function BotonesV2() {
  return (
    <View style = {style.mainS}>
        <Text style={style.title}>Botones Personalizados</Text>
        {/*Boton grande*/}
        <TouchableOpacity style={style.botonGrande}>
            <Text style={style.textoBoton}>Boton Grande</Text>
        </TouchableOpacity>
        {/*Boton grande con icono*/}
        <TouchableOpacity style={style.botonConIcono}>
            <Icon name="send" size={20} color={'#ffff'} style={style.iconoIzquierda}/>
            <Text style={style.textoBoton}>Boton Grande</Text>
        </TouchableOpacity>
        {/*Boton sombreado*/}
        <TouchableOpacity style={[style.botonSombreado, style.sombra]}>
            <Text style={style.textoBoton}>Sombra</Text>
        </TouchableOpacity>
    </View>
  );
}
const style = StyleSheet.create({
    mainS:{
        flex:1,
        backgroundColor:'#d5dde7',
        paddingTop: Platform.OS ==='android' ? StatusBar.currentHeight: 44,
        padding: 16,
    },
    title:{
        fontSize:22,
        fontWeight: 'bold',
        marginTop:20,
        textAlign:'center'
    },
    textoBoton:{
        color: 'rgba(5, 5, 5, 1)',
        fontWeight: 'bold',
        fontSize: 15,
        textAlign: 'center'
    },
    botonGrande:{
        backgroundColor:'#ffff',
        padding: 10,
        borderRadius: 15,
        marginTop: 10,
        alignSelf: 'center'
    },
    botonConIcono:{
        backgroundColor:'#cacd23ff',
        marginTop: 10,
        flexDirection:'row',
        alignContent:'center',
        justifyContent:'center',
        paddingVertical: 12,
        borderRadius: 15,

    },
    iconoIzquierda:{
        marginRight: 10,
    },
    botonSombreado:{
        marginTop: 10,
        backgroundColor: '#ff9800',
        paddingVertical: 14,
        borderRadius: 10,
        marginBottom: 15,
    },
    sombra:{
        ...Platform.select({
            android: {
                elevation: 6,
            },
            ios: {
                shadowColor: '#000',
                shadowOffset: {width: 0, height: 2},
                shadowOpacity: 0.3,
                shadowRadius: 4,
            }
        })
    }
    
})