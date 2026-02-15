import { View, Image, ScrollView, Text, TextInput, TouchableOpacity } from 'react-native'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import React, { useEffect, useState } from 'react'
import { BellIcon, MagnifyingGlassIcon } from 'react-native-heroicons/outline'
import { StatusBar } from 'expo-status-bar' 
import { images } from  '../utils/img'
import  Categories from '../components/categories'
import Recipes from '../components/recipes'
import { fetchCategory ,fetchMealData}  from '../utils/API'
import Loading from '../components/loading'


export default function HomeScreen() {

   const [activeCategory, setActiveCategory] = useState('Beef')
   const [categories, setCategories] = useState([])
   const [meals, setMeals] = useState([])


   // 1. Fetch Categories once when the component mounts
    useEffect(()=>{
           fetchCategory().
           then((data)=> setCategories(data))
           
      },[])// Empty array means "only run once on start"

    // 2. Fetch Meals whenever the ACTIVE category changes
    useEffect(()=>{
      // Prevent fetching if no category is selected yet
          if(activeCategory){
             fetchMealData(activeCategory).then((data)=>{setMeals(data)})
          }
      },[activeCategory])// This triggers whenever the user taps a new category
   

  return (
      <View className='flex-1'>
        <StatusBar style={ images.mode? 'dark':'light'}/>

        <ScrollView showsVerticalScrollIndicator={false} 
                      contentContainerStyle={{paddingBottom : 50}}
                      contentContainerClassName='flex gap-y-6 pt-14'>

            {/* Avatar and bell icon  */}
            <View className='mx-4 flex-row justify-between items-center mb-2'>
              <Image source={images.logo} style={{ height: hp(5), width: hp(5.5)}}/>
              <BellIcon size={hp(4)} color='gray' />
            </View>

              {/* Greeting and puchline */}
              <View className='mx-4 space-y-2 mb-4'>
                    <Text style={{fontSize: hp(1.7)}}> Hello, Wisdom</Text>
                    <View>
                        <Text style={{fontSize: hp(3.8)}} className='font-semibold text-neutral-600'>
                          Make Your Own food
                        </Text>
                    </View>
                    <View>
                        <Text style={{fontSize: hp(3.8)}} className='font-semibold text-neutral-600'>
                          Stay at <Text className='text-amber-400'>home</Text>
                        </Text>
                    </View>

              </View>

            
            {/* search bar */}
            <View className='mx-4 flex-row items-center bg-black/10 rounded-full p-[6px]'>

              <TextInput placeholder ='Search any recipe'
                  placeholderTextColor={'gray'}
                  style={{fontSize: hp(1.7)}}
                  className='flex-1 text-base mb-1 pl-3 tracking-wider'
                  />
           
                <TouchableOpacity className='bg-white p-3 rounded-full' onPress={() => {}}> 
                    <MagnifyingGlassIcon size={hp(2.5)} strokeWidth={3} color='gray'/>
                </TouchableOpacity>

            </View>


            {/* Categories */}
            <View>
              {/* An if statement that will render the categories only when the cataegory data has been fetched */}
             {categories.length>0 && < Categories categories={categories}  activeCategory={activeCategory}  setActiveCategory={setActiveCategory}/> }
            </View> 


            {/* Recipes */}
            <View>
              {categories.length<=0?  <Loading size='large' style='mt-40'/> : <Recipes mealData={meals}/>}
            </View>

        </ScrollView>

      </View>
  )
}
// 