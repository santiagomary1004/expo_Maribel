import { Image, StyleSheet, Text, View } from "react-native";

export default function CardBasicoImg() {
    return (
        <View style={style.card}>
            <Image style={style.img} source={{uri:'https://content.nationalgeographic.com.es/medio/2018/02/27/playa-de-isuntza-lekeitio__1280x720.jpg'}}/>
            <Text style={style.titulo}>Card con img</Text>
            <Text style={style.contenido}>Contenido del card</Text>
        </View>

    );
}
const style = StyleSheet.create({
    card:{
        backgroundColor: '#ffff',
        padding: 16,
        margin: 10,
        borderRadius: 10,
        shadowColor: '#282828',
        elevation: 4,
        shadowOpacity: 0.5,
        shadowRadius: 4,
    },
    titulo:{
        fontSize:14,
        fontWeight: 'bold',
        marginTop: 5,
    },
    contenido:{
        marginTop: 4,
    },
    img:{
        width: '100%',
        height: 150,
        borderRadius: 10,
    }
})
