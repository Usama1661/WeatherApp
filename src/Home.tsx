import React, { useState } from 'react';
import { View, Text, ImageBackground, Image, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { deviceHeight, deviceWidth } from './Dimentions';
import Icon from 'react-native-vector-icons/Ionicons';
import Cards from './Cards';
import { Touchable } from 'react-native';

const Home = (props) => {
    const[city, setCity]=useState('');

    const cities = [

        {
            name: 'Islamabad',
            image: require('../assets/images/image8.jpg')
        },
        {
            name: 'New Delhi',
            image: require('../assets/images/image3.jpg')
        },
        {
            name: 'New York',
            image: require('../assets/images/image4.jpg')
        },
        {
            name: 'London',
            image: require('../assets/images/image5.jpg')
        },
        {
            name: 'California',
            image: require('../assets/images/image7.jpg')
        },
        {
            name: 'Sydney',
            image: require('../assets/images/image6.jpg')
        },
    ]

    return (
        <View>
            <ImageBackground source={require('../assets/images/image2.jpg')} style={{ height: deviceHeight, width: deviceWidth }} imageStyle={{ opacity: 0.7, backgroundColor: "black" }} />
            <View style={{ position: 'absolute',paddingVertical: 20,
                    paddingHorizontal: 10,  }}>
                <View style={{ 
                    
                    flexDirection: 'row', 
                    justifyContent: "space-between", 
                    alignItems: 'center', 
                    width: deviceWidth - 20 
                    }}>
                   
                   
                    <TouchableOpacity onPress={() => {}}>
                    <Icon name="menu" size={45} color='white' />
                    </TouchableOpacity>
                    <TouchableOpacity>
                    <Image source={require('../assets/images/user.jpg')} 
                    style={{ 
                        
                        height: 46, 
                        width: 46, 
                        borderRadius: 50 
                        }} />
                        </TouchableOpacity>
                </View>
               <View style={{paddingHorizontal: 20, marginTop: 100}}>
               <Text style={{
                    fontSize: 30,
                    color: 'white',
                    
                }}>Hello M Usama</Text>
                <Text
                style={{
                    color:'white',
                    fontSize: 22
                }}>
                    Search city by name
                </Text>
                <View style={{flexDirection: 'row', justifyContent:'space-between',alignContent:'center', borderRadius:50, borderWidth: 1, borderColor:'white', marginTop: 10, paddingHorizontal: 10}}>
                    <TextInput
                    value={city}
                    onChangeText={val => setCity(val)}
                     placeholder='Search City' placeholderTextColor='white'
                    style={{paddingHorizontal:5, color: 'white', fontSize: 16}}/>
                    <TouchableOpacity onPress={() => props.navigation.navigate('Details', {name: city})}>
                    <Icon name='search' size={27} color='white' 
                    style={{marginTop: 10}}/>
                    </TouchableOpacity>
                </View>
                <Text style={{color: 'white', fontSize: 22, paddingHorizontal: 10, marginTop: 200, marginBottom: 10}}>My Locations</Text>
                <FlatList 
                horizontal
                data={cities} renderItem={({item})=>(
                    <Cards name={item.name} image={item.image} navigation={props.navigation}/> 
                
                )}
                />
               </View>
            </View>
        </View>

    );
}

export default Home;
