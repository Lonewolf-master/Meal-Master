import { View,  ScrollView, Image, TouchableOpacity,  } from 'react-native'
import React, { Dispatch, SetStateAction } from 'react'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
// import { categoryData } from  '../utils/img'
import Animated, { BounceIn} from 'react-native-reanimated';

                                        // Parameters                                  datatype for tsx
export default function Categories({categories, activeCategory,setActiveCategory}:{categories:any[],activeCategory:string,setActiveCategory:Dispatch<SetStateAction<string>>}) {


  return (
      <View>
          <ScrollView 
              horizontal showsHorizontalScrollIndicator={false}
              contentContainerStyle={{paddingHorizontal: 16}}
              contentContainerClassName='gap-x-4'>
                  {
                      categories.map((data,index)=>{
                          let isActive = data.strCategory=== activeCategory;
                          let activeButtonClass = isActive? 'bg-amber-400': 'bg-black/10'
                          let activeTextClass = isActive? 'text-amber-400 font-bold': 'text-neutral-600 '

                          return (
                            
                              <TouchableOpacity onPress={()=>{
                                setActiveCategory(data.strCategory)
                            }} key={index} 
                                      className='flex items-center gap-y-1'> 
                                  <Animated.View entering={BounceIn.duration(600).delay(600).springify().damping(12)} className={`rounded-full p-2 ${activeButtonClass}`}>
                                          <Image 
                                                // uri => (Uniform Resource Identifier)
                                              source={{uri: data.strCategoryThumb}} 
                                              style={{width: hp(7), height: hp(7)}}
                                              className='rounded-full'/>
                                  </Animated.View>
                                  <Animated.Text entering={BounceIn.duration(600).delay(600).springify().damping(12)} 
                                                className={`text-wrap text-center ${activeTextClass}`} 
                                                style={{fontSize: hp(1.6)}}>

                                      {data.strCategory}

                                  </Animated.Text>
                              </TouchableOpacity>
                          );
                      })
                  }  
          </ScrollView>
      </View>
  );
}


// Note: When defining the data type for a function(higher-order callback function) in Typescript

// Method 1
// setActiveCategory: Dispatch<SetStateAction<string>>;
// This type means: "A function used to update a string state"
// - Dispatch: The command to send an update.
// - SetStateAction: The actual new value (e.g., 'Beef') or a function that creates it.
// - <string>: Tells TypeScript this state only handles text.
// The "Mental Shortcut":  Dispatch (The Delivery Man) → SetStateAction (The Package) → <string> (What's inside the box)

// Methos 2
// setActiveCategory: (category: string) => void;
// "A function that takes a string and returns nothing (void)"
