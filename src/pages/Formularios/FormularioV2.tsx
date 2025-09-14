import Icon from "react-native-vector-icons/FontAwesome";
import { Dimensions, Image, Platform, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native"

const { width } = Dimensions.get('window');
export const FormularioV2 = () => {
    return (
        <View style={style.mainS}>
            <ScrollView>
                <Text style={style.title} >Formulario V2</Text>

                <View style={style.container} >
                    <TouchableOpacity style={style.cerrarBoton}>
                        <Icon name="close" size={20} color={'#fff'}/>
                    </TouchableOpacity>

                    <Image source={{ uri: 'https://www.shutterstock.com/image-vector/cute-cartoon-cat-profile-avatar-600nw-2432356437.jpg' }} style={style.avatar} />
                    <Text style={style.name}>Maribel Santiago</Text>
                    <View style={style.infoContainer}>
                        <Text style={style.label}>Carrera</Text>
                        <Text style={style.info}>Ing. Sistemas Computacionales</Text>
                        <Text style={style.label}>Especialidad</Text>
                        <Text style={style.info}>Desarrollo de Software</Text>
                        <Text style={style.label}>Correo</Text>
                        <Text style={style.info}>maribel@santiago.com</Text>
                        <Text style={style.label}>Telefono</Text>
                        <Text style={style.info}>1234567890</Text>
                        <Text style={style.label}>N.C</Text>
                        <Text style={style.info}>22920262</Text>
                    </View>
                    <TouchableOpacity style={style.botonConIcono}>
                        <Icon name="save" size={20} color={'#ffff'} style={style.iconoIzquierda} />
                        <Text style={style.textoBoton}>Guardar</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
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
        textAlign: 'center',
        marginBottom: 15,
    },
    container: {
        width: '100%',
        backgroundColor: '#ffff',
        borderRadius: 15,
        padding: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 10,
        elevation: 5,
    },
    avatar: {
        width: width * 0.35,
        height: width * 0.35,
        borderRadius: (width * 0.35) / 2,
        marginBottom: 20,
        borderWidth: 2,
        borderColor: '#cbcbcb',
    },
    name: {
        color: '#ffff',
        fontWeight: 'bold',
        fontSize: 17,
        marginBottom: 10,
        borderRadius: 20,
        backgroundColor: '#ff0000',
        padding: 5,
    },
    infoContainer: {
        width: '100%',
        marginBottom: 15,
    },
    label: {
        fontWeight: 'bold',
        fontSize: 13,
        marginBottom: 10,
    },
    info: {
        fontSize: 13,
        marginBottom: 10,
        borderRadius: 15,
        backgroundColor: '#e8e8e8',
        padding: 10,
    },
    botonConIcono: {
        backgroundColor: '#1f62ff',
        marginTop: 10,
        flexDirection: 'row',
        alignContent: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        borderRadius: 15,
        width: '100%'
    },
    iconoIzquierda: {
        marginRight: 10,
    },
    textoBoton: {
        color: '#ffffff',
        fontWeight: 'bold',
        fontSize: 15,
        textAlign: 'center'
    },
    cerrarBoton:{
        position: 'absolute',
        top: 15,
        right: 15,
        zIndex:10,
        borderRadius: 30,
        backgroundColor: '#ff0000',
        width: 30,
        height: 30,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 3,

    }

})