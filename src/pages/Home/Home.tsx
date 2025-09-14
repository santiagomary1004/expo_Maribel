import { Image, View, StyleSheet, Text, } from 'react-native';

export default function Home() {
  return (
    <View style = {styles.container}>
      <Image style={{width:150, height:150, borderRadius:50}} source = {{uri:'https://www.shutterstock.com/image-vector/cute-cartoon-cat-profile-avatar-600nw-2432356437.jpg'}}/>
      <Text style = {styles.h1}>Bienvenidos</Text>
      <Text style = {styles.h2}>a la clase de parrafos</Text>
      <Text style = {styles.h3}>de la materia de Desarrollo de Aplicaciones Moviles</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d5dde7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  h1:{fontSize:30, fontWeight:'bold'},
  h2:{fontSize:20, fontWeight:'600', marginTop:10},
  h3:{fontSize:10, fontWeight:'500',lineHeight:22}
});
