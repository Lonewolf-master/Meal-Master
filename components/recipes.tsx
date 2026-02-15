import { View, Text, Pressable,Image } from 'react-native'
import MasonryList from '@react-native-seoul/masonry-list';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import React from 'react'
import Loading from '../components/loading'
// import { categoryData } from  '../utils/img'
import Animated, { FadeInDown, FadeInLeft} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';


export default function Recipes({mealData}:{mealData:any[]}) {
  //Note navigation is passed into the recipe card so that is will not be defined in a loop
  const navigation = useNavigation()  
   
  return (
    <View className='mx-4 flex gap-y-3'>
      <Text style={{fontSize: hp(3)}} className='font-semibold text-neutral-600'>Recipes</Text>
      <View>
          {
             mealData.length === 0 ?( <Loading style='mt-20' size='large'/> ):( 
              <MasonryList
                  data={mealData}
                  keyExtractor={(item): string => item.idMeal}
                  numColumns={2}
                  showsVerticalScrollIndicator={false}
                  renderItem={({item, i}) => <RecipesCard item={item} index={i} navigation={navigation}/>}
                  // refreshing={isLoadingNext}
                  // onRefresh={() => refetch({first: ITEM_CNT})}
                  onEndReachedThreshold={0.1}
                  // onEndReached={() => loadNext(ITEM_CNT)}
                  />)
            }
    
      </View>
    </View>
  )
}

const RecipesCard = ({item, index, navigation}:{item:any,index:number,navigation:any})=>{ 

  let isEven = index%2 === 0
    // console.log(index)
    // console.log(index%3)
    return(
        <Animated.View entering={FadeInDown.delay(1000).duration(1000).springify()}>
            <Pressable onPress={()=>{navigation.navigate("RecipeDetail",item)}}
                    style={{width: '100%', paddingLeft: isEven? 0: 8, paddingRight: isEven? 8: 0}}
                    className='flex justify-center mb-4 gap-y-1'>

                <Image source={{uri:item.strMealThumb}}
                        style={{width:'100%', height: index%3===0? hp(25):hp(35), borderRadius: 35 }}
                        className='bg-black/5' 
                         // @ts-ignore
                        sharedTransitionTag={item.strMeal}
                />
                <Animated.Text entering={FadeInLeft.delay(1000).duration(1000).springify()} style={{fontSize: hp(1.8)}} className=' text-start font-semibold text-wrap'>
                  {`${index + 1}  ${item.strMeal}`}
                </Animated.Text>
            </Pressable>
        </Animated.View>
    )
}