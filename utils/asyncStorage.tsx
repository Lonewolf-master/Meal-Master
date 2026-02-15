// import AsyncStorage from '@react-native-async-storage/async-storage'
// import  { useEffect, useState } from 'react'
// import Animated from 'react-native-reanimated';

// export default function Async({props}:{props:string}) {

//     const [catchedSource, setCachedSource ] = useState(null)
//     const  uri  = ''
//     useEffect( ()=>{
//         const getCatchImage = async ()=>{
//             try{
//                 const catchedImageData = await AsyncStorage.getItem(uri);
//                 if(catchedImageData){
//                     setCachedSource({uri: catchedImageData})
//                 }else{
//                     const response = await fetch(uri)
//                     const imageBlob = await response.blob()
//                     const base64Data = await new Promise( (resolve)=> {
//                         const reader = new FileReader();
//                         reader.readAsDataURL(imageBlob)
//                         reader.onloadend = ()=>{
//                             resolve(reader.result)
//                         };
//                     });
//                     await AsyncStorage.setItem(uri, base64Data );
//                     setCachedSource({uri: base64Data });
//                 }

//             }catch(error){
//                 console.error('Error catching image', error)
//                 setCachedSource({uri})
//             };
//         }
//         getCatchImage() 
//     },[])
//         return <Animated.Image source={catchedSource} {...props}/>
// }