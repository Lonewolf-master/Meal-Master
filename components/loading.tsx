import { View, ActivityIndicator } from 'react-native'
import React from 'react'

export default function Loading({size, style}:{size:string,style:string}) {
  // console.log("size: "+size)
  return (
    <View className='flex-1 justify-center items-center'>
      <ActivityIndicator size='large' className ={`${style}`} color="#E67E22"  />
    </View>
  );
}
// }'mt-20'