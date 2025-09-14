import Icon from "react-native-vector-icons/FontAwesome";
import { Platform, SafeAreaView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native"

export const Formulario = () => {
    return (
        <View style={style.mainS}>
            <Text style={style.title}>Registro de Alumno</Text>
            <Text style={style.label}>Nombre:</Text>
            <TextInput style={style.input} placeholder="Escribe tu nombre" />
            <Text style={style.label}>Carrera:</Text>
            <TextInput editable={false} style={style.input} placeholder="Escribe tu carrera" />
            <Text style={style.label}>Descripcion:</Text>
            <TextInput style={[style.input, style.textArea]} placeholder="Describe tu personalidad" multiline={true} numberOfLines={4} />
            <Text style={style.label}>Correo Electronico:</Text>
            <TextInput style={style.input} placeholder="Ingrese el correo" keyboardType="email-address" />
            <Text style={style.label}>Contraseña:</Text>
            <TextInput style={style.input} placeholder="********" secureTextEntry />
            <Text style={style.label}>Telefono:</Text>
            <TextInput style={style.input} placeholder="123456" keyboardType="phone-pad" />
            <TouchableOpacity style={style.botonConIcono}>
                <Icon name="send" size={20} color={'#ffff'} style={style.iconoIzquierda} />
                <Text style={style.textoBoton}>Boton Grande</Text>
            </TouchableOpacity>
        </View>
    )
}
const style = StyleSheet.create({
    mainS: {
        flex: 1,
        backgroundColor: '#d5dde7',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 44,
        padding: 16,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginTop: 20,
        textAlign: 'center'
    },
    label: {
        fontWeight: 'bold',
        marginTop: 10,
        marginBottom: 10,
    },
    input: {
        borderWidth: 1,
        borderColor: '#aaa',
        borderRadius: 15,
        backgroundColor: '#ffff'
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
        //paddingTop: 0,
    },
    botonConIcono:{
        backgroundColor:'#2383cdff',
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
    textoBoton:{
        color: '#ffffff',
        fontWeight: 'bold',
        fontSize: 15,
        textAlign: 'center'
    },

})