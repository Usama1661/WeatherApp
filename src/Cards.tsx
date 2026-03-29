import React from 'react';
import { View, Text, ImageBackground, TouchableOpacity } from 'react-native';
import { deviceHeight, deviceWidth } from './Dimentions';
import Home from './Home';

const Cards = ({ name, image, navigation}) => {
  return (
    <TouchableOpacity style={{marginHorizontal: 10}} onPress={()=> navigation.navigate('Details', {name})}>
      <ImageBackground source={image} style={{opacity: 0.8,height: deviceHeight / 5, width: deviceWidth / 2 - 50}} imageStyle={{borderRadius: 16}}/>
      <View style={{position: "absolute", width: "100%", height:"100%"}}>
        <Text style={{fontSize: 22, width: "100%", height:"100%", textAlign: 'center', textAlignVertical: "center", color: 'white', fontWeight: 'bold'}}>{name}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default Cards;
