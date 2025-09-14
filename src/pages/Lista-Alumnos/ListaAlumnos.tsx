import { Image, Platform, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";

export const ListaAlumnos = () => {
    return (
        <View style={style.mainS}>
            {/* Inicio de AppBar */}
            <View style={style.appBar}>
                <Icon name="arrow-left" size={20} color={'#000'} />
                <Text style={style.appBarTitle}>Lista de Usuarios</Text>
                <View style={{ width: 20 }}></View>
            </View>
            {/* Cierre de AppBar */}
            {/* Inicio de contenido (lista de alumnos)*/}
            <ScrollView style={{ padding: 16 }}>
                <Text style={style.sectionTitle}>Alumnos de Aplicaciones Moviles</Text>

                {[1, 2,3,4,5,6,7].map((index) => (
                    <View style={style.card}>
                        <Image source={{ uri: 'https://www.shutterstock.com/image-vector/cute-cartoon-cat-profile-avatar-600nw-2432356437.jpg' }} style={style.avatar} />
                        <View style={style.cardInfo}>
                            <Text style={style.userName}>Maribel Santiago</Text>
                            <Text style={style.userDetails}>Ing. en Sistemas Computacionales</Text>
                            <TouchableOpacity style={style.saveButton}>
                                <Text style={style.saveButtonText}>Ver más</Text>

                            </TouchableOpacity>
                        </View>
                    </View>
                ))}
            </ScrollView>
            {/* Cierre de contenido (lista de alumnos) */}
            {/* Inicio de navbar */}
            <View style={style.navBar}>
                <View style={style.navItem}>
                    <Icon name="home" size={20} color={'#0000'}/>
                    <Text style={style.navText}>Inicio</Text>
                </View>
                <View style={style.navItem}>
                    <Icon name="save" size={20} color={'#0000'}/>
                    <Text style={style.navText}>Guardar</Text>
                </View>
                <View style={style.navItem}>
                    <Icon name="user" size={20} color={'#0000'}/>
                    <Text style={style.navText}>Usuario</Text>
                </View>
            </View>
            {/* Cierre de navbar */}
        </View>
    )
}
const style = StyleSheet.create({
    mainS: {
        flex: 1,
        backgroundColor: '#d5dde7',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 44,
        //padding: 16,
    },
    appBar: {
        height: 50,
        width: '100%',
        backgroundColor: '#e2acf3ff',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
    },
    appBarTitle: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    sectionTitle: {
        fontSize: 15,
        fontWeight: 'bold',
        padding: 16,
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 50,
        marginRight: 12,
    },
    card: {
        padding: 16,
        flexDirection: 'row',
        borderRadius: 16,
        backgroundColor: '#ffff',
        elevation: 2,
        marginBottom: 5,
    },
    cardInfo: {
        flex: 1,
        justifyContent: 'center',
    },
    userName: {
        fontWeight: 'bold',
        fontSize: 16,
        marginBottom: 10,
    },
    userDetails: {
        fontWeight: 'bold',
        fontSize: 14,
        marginBottom: 10,
    },
    saveButton: {
        backgroundColor: '#1f62ff',
        marginTop: 10,
        padding: 10,
        alignSelf: 'flex-end',
        paddingVertical: 6,
        borderRadius: 15,
    },
    saveButtonText: {
        color: '#ffff',
        fontWeight: 'bold',
    },
    navBar:{
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        height: 70,
        backgroundColor: '#e2acf3ff',
        borderTopWidth: 1,
    },
    navItem:{
        alignItems: 'center',
    },
    navText:{
        fontSize: 12,
        color: '#0000',
        marginTop: 4,
    }
});