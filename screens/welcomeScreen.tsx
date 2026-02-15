import { View, Image, Text } from 'react-native'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Animated, { useSharedValue, withSpring } from 'react-native-reanimated';
import React, { useEffect } from 'react'
import { StatusBar } from 'expo-status-bar' 
import { images } from  '../utils/img'
import {colors} from '../utils/themes'
import { useNavigation } from '@react-navigation/native';


export default function WelcomeScreen() {
  // Getting the device dimensions size
  // const {width, height } = useWindowDimensions()
  // console.log('Phone size', width, height)

  // setting a navigation object to navigate between screens
  const navigation = useNavigation()

  // Defining two different object of the same class
  const ring1padding = useSharedValue(0)
  const ring2padding = useSharedValue(0)

  useEffect( ()=>{

    // Reseting the values to zero to prevent padding increasing
    ring1padding.value = 0
    ring2padding.value = 0

    // animation start after timeout
    setTimeout(()=> ring1padding.value = withSpring(ring1padding.value + hp(2)), 100)
    setTimeout(()=> ring2padding.value = withSpring(ring2padding.value + hp(6)), 300)
    // @ts-ignore
    setTimeout(() => {navigation.navigate("Home") }, 3000)

  })

  return (
    <View className='flex-1 justify-center items-center' style={{ backgroundColor: colors.bg}}>
      
       <StatusBar style={ images.mode? 'dark':'light'}/>

      {/* Logo images with ring */}
      <Animated.View className='bg-white/20 flex p-20 justify-center items-center rounded-full' style={{padding: ring2padding}}>
        <Animated.View className='bg-white/20  rounded-full' style={{padding: ring2padding}}>
            <Image source={images.logo} style={{width:hp(30), height:hp(30)}}/> 
            {/* style={{width:hp(35), height:hp(35) */}
        </Animated.View>
      </Animated.View>                       

      {/* title and Punchline */}
      <View className='flex justify-center items-center gap-y-2 mt-5'>
          <Text className='font-bold text-white tracking-widest' style={{fontSize:hp(6)}}>
            Meal Master
          </Text>
          <Text className=' text-center w-80 font-medium text-white tracking-widest'style={{fontSize:hp(2)}} >
            Master Your Menu, Master Your Kitchen 
          </Text>
      </View>

    </View>
  )
}