import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import { ChevronLeftIcon, ClockIcon, UsersIcon, Square3Stack3DIcon, FireIcon } from 'react-native-heroicons/outline'
import { HeartIcon }from 'react-native-heroicons/solid'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {StatusBar} from 'expo-status-bar'
import Animated, { FadeInDown} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import {fetchMealDetails} from '../utils/API'
import Loading from '../components/loading'
import YouTubeIframe from 'react-native-youtube-iframe'



export default function DetailScreen(props: any) {

    const { idMeal, strMealThumb, strMeal } = props.route.params;
    const navigation = useNavigation()
    const [isFavorite, setFavorite] = useState(false) 
    const [meal, setMeal] = useState<any>(null)
    const [loading, setloading] = useState(true)

    useEffect(()=>{
        fetchMealDetails(idMeal).then((data)=> {
          setMeal(data)
          setloading(false)
          console.log('MealScreen:',data)
        })
        
    },[idMeal])

    // Object datatype for typescript Ex: Meal:{ [key: string]: any
    const ingredientsIndexes= (Meal:{ [key: string]: any })=>{
        if(!Meal) return [];
        let indexes = [];
        for(let i=1; i<=20; i++){
            if(Meal[`strIngredient${i}`]){
              indexes.push(i);
            }
        }
        return indexes;
    }   

      // Video regex Ai code for getting YT-video
      const getYoutubeVideoId = (url:string) => {
          // This regex covers youtu.be, youtube.com/embed/, and watch?v=
          const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i;
          const match = url.match(regex);
          if (match && match[1]) {
            // console.log('VideoId', match[1])
              return match[1] 
          }
          return null;
      }

    return (
        <View className='flex-1 bg-white'>

            <ScrollView showsVerticalScrollIndicator={false}
                  contentContainerClassName=' bg-white flex'
                  className='flex-1'>

              <StatusBar style='light'/>

                {/* Recipes Imgae */}
                <View className='flex-row justify-center'>
                  <Image 
                    source={{ uri: strMealThumb }}
                    style={{ width: wp(98), height: hp(50), borderRadius: 53, borderBottomLeftRadius:40, borderBottomRightRadius:40, marginTop:4  }}
                    resizeMode="cover"
                    // @ts-ignore
                    sharedTransitionTag={strMeal}
                />
                </View>

                {/* Buttons */}
                <Animated.View entering={FadeInDown.duration(700)} className='flex-row absolute w-full justify-between pt-14'>
                      {/* BackButton */}
                  <TouchableOpacity onPress={()=> navigation.goBack()}
                         className='flex-row rounded-full bg-white   ml-5 justify-center items-center p-2 '>
                        <ChevronLeftIcon size={hp(3.5)} strokeWidth={4.5} color='#fbbf24'/>
                  </TouchableOpacity> 
                      {/* LoveButton  */}
                  <TouchableOpacity onPress={()=>{setFavorite(!isFavorite)}}
                        className='flex-row mr-5 rounded-full bg-white  justify-center items-center p-2'>
                        <HeartIcon size={hp(3.5)} className='bg-blue' strokeWidth={4.5} color= {isFavorite? 'red' : 'gray'}/>
                  </TouchableOpacity> 

                </Animated.View>

                {/*Show meal Decription*/}
                  {loading ? (
                        <Loading size='large' style='mt-40'/>
                    ):( 
                        <View
                                className="px-4 flex-1 justify-between gap-y-4 pt-8">

                            {/* name and Area */}
                            <Animated.View  entering={FadeInDown.duration(700)}>
                                <Text style={{fontSize: hp(3)}} className=" text-neutral-700 font-bold">
                                    {meal?.strMeal}
                                </Text>
                                <Text  style={{fontSize: hp(2)}} className=" text-neutral-500 font-medium">
                                    {meal?.strArea}
                                </Text>
                            </Animated.View>

                            {/* misc */}
                            <Animated.View entering={FadeInDown.delay(200).duration(700)} className='flex-row justify-around'>

                                    {/* Clock section */}

                                    <View className='flex rounded-full bg-amber-300 py-4 px-2'>
                                          <View style={{height: hp(6.5), width: hp(6.5)}}
                                                className='bg-white rounded-full flex items-center justify-center'>
                                                  <ClockIcon size={hp(4)} strokeWidth={2.5} color='#525252'/>
                                          </View>
                                          <View className='flex items-center py-2 gap-y-1'>
                                              <Text style={{fontSize: hp(2)}} className='font-bold text-neutral-700'>
                                                35
                                              </Text>
                                              <Text style={{fontSize: hp(1.5)}} className='font-bold text-neutral-700'>
                                                Mins
                                              </Text>
                                          </View>
                                    </View>

                                    {/* User section */}

                                    <View className='flex rounded-full bg-amber-300 py-4 px-2'>
                                          <View style={{height: hp(6.5), width: hp(6.5)}}
                                                className='bg-white rounded-full flex items-center justify-center'>
                                                  <UsersIcon size={hp(4)} strokeWidth={2.5} color='#525252'/>
                                          </View>
                                          <View className='flex items-center py-2 gap-y-1'>
                                              <Text style={{fontSize: hp(2)}} className='font-bold text-neutral-700'>
                                                03
                                              </Text>
                                              <Text style={{fontSize: hp(1.5)}} className='font-bold text-neutral-700'>
                                                Servings
                                              </Text>
                                          </View>
                                    </View>

                                    {/* Calories */}

                                    <View className='flex rounded-full bg-amber-300 py-4 px-2'>
                                          <View style={{height: hp(6.5), width: hp(6.5)}}
                                                className='bg-white rounded-full flex items-center justify-center'>
                                                  <FireIcon size={hp(4)} strokeWidth={2.5} color='#525252'/>
                                          </View>
                                          <View className='flex items-center py-2 gap-y-1'>
                                              <Text style={{fontSize: hp(2)}} className='font-bold text-neutral-700'>
                                                103
                                              </Text>
                                              <Text style={{fontSize: hp(1.5)}} className='font-bold text-neutral-700'>
                                                Cal
                                              </Text>
                                          </View>
                                    </View>

                                    {/* Difficulty */}

                                    <View className='flex rounded-full bg-amber-300 py-4 px-2 justify-between'>
                                          <View style={{height: hp(6.5), width: hp(6.5)}}
                                                className='bg-white rounded-full flex items-center justify-center'>
                                                  <Square3Stack3DIcon size={hp(4)} strokeWidth={2.5} color='#525252'/>
                                          </View>
                                          <View className='flex items-center py-2 gap-y-1'>
                                              <Text style={{fontSize: hp(1.5)}} className='font-bold text-neutral-700'>
                                                Easy
                                              </Text>
                                          </View>
                                    </View>
                                    
                            </Animated.View>
          

                            {/* Ingredients */}

                              <Animated.View entering={FadeInDown.delay(300).duration(700)}className='flex gap-y-4'>
                                    <Text style={{fontSize: hp(2.5)}} className='font-bold  text-neutral-700'>
                                      Ingredients
                                    </Text>
                                    <View className=' flex gap-y-2 ml-3'>
                                        {
                                           ingredientsIndexes(meal).map((i)=>{
                                                return(
                                                    <View key={i} className='flex-row gap-x-4' >  

                                                        {/* Round Button  */}
                                                        <View style={{width:hp(2), height: hp(2)}}
                                                              className='bg-amber-300 rounded-full'>
                                                        </View>

                                                        {/* Ingredient Name & Measures*/}
                                                        <View className='flex-row gap-x-2'>
                                                              <Text style={{fontSize: hp(1.7)}} className='font-extrabold text-neutral-700'>{meal[`strMeasure${i}`]}</Text>
                                                              <Text style={{fontSize: hp(1.7)}} className='font-medium text-neutral-600'>{meal[`strIngredient${i}`]}</Text>
                                                        </View>

                                                    </View>
                                                )
                                           })
                                        }
                                    </View>
                              </Animated.View>


                              {/* Menu Instruction */}

                              <Animated.View entering={FadeInDown.delay(400).duration(1000)} className='flex gap-y-4'>
                                    <Text style={{fontSize: hp(2.5)}} className='font-bold  text-neutral-700'>
                                      Instructions
                                    </Text>
                                    <Text style={{fontSize:hp(1.7)}} className='text-neutral-700'>
                                      {
                                        meal?.strInstructions
                                      }
                                    </Text>
                              </Animated.View>


                              {/* Recipes Video */}
                             
                               {
                                 meal?.strYoutube && (
                                  <Animated.View entering={FadeInDown.delay(500).duration(1000)} className='flex gap-y-4'>

                                    <Text style={{fontSize:hp(2.5)}} className='font-bold  text-neutral-700'>
                                      Recipes Video
                                    </Text>

                                      <View>
                                        <YouTubeIframe
                                            videoId={getYoutubeVideoId(meal.strYoutube)}
                                            height={hp(30)}
                                        />
                                      </View>
                                  </Animated.View> 

                                 )
                               }

                        </View>
                      )
                  }
                
            </ScrollView>



        </View>
    );
}
