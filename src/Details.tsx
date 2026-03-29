import React, { useEffect, useState } from 'react';
import { View, Text, ImageBackground, TouchableOpacity, Image} from 'react-native';
import { deviceHeight, deviceWidth } from './Dimentions';
import Icon from 'react-native-vector-icons/Ionicons';
import { API_KEY } from './Constants';
const Details = (props) => {
    const [data, setData] = useState();
    const {name} = props.route.params;

    useEffect(() =>{
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${name}&appid=${API_KEY}`,)
        .then(res => res.json())
        .then(res => setData(res))
        .catch(err => console.log(err));
    }, []);

    const Data = ({value, title}) =>  <View 
    style=
    {{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'

    }}>
    <Text style={{color: 'grey', fontSize:22}}>{title}</Text>
    <Text style={{color: 'white', fontSize:22}}>{value}</Text>
</View>

     

  return (
    <View>
       <ImageBackground source={require('../assets/images/image1.jpg')} style={{ height: deviceHeight, width: deviceWidth }} imageStyle={{ opacity: 0.7, backgroundColor: "black" }} />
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

                {
                data ? <View style={{flexDirection: 'column', justifyContent: 'space-evenly', alignItems: 'center', height: deviceHeight - 100}}>
                     <View>
                     <Text style={{color: 'white', fontSize: 40}}>{name}</Text>
                     <Text style={{color: 'white', fontSize: 22, textAlign: 'center'}}>{data ['weather'][0]['main']}</Text>
                     </View>

                     <Text style={{color: 'white', fontSize: 60}}>{(data['main']['temp']-273).toFixed(2)}&deg; C</Text>
                    <View >
                    <Text style={{color: 'white', fontSize: 22, marginBottom: 16}}>Weather Details</Text>
                     <View style={{width: deviceWidth - 80}}>
                       <Data value={data['wind']['speed']} title='Wind'/>
                       <Data value={data['main']['pressure']} title='Pressure'/>
                       <Data value={`${data['main']['humidity']}%`} title='Humidity'/>
                       <Data value={data['visibility']} title='Visibility'/>
                       <Data value={`${(data['main']['feels_like']-273).toFixed(1)} C`} title='Feel Like'/>
                     </View>
                    </View>

                </View> : null
            }
                </View>

           
    </View>
  );
}

export default Details;
