import * as React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import HomeScreen from 'screens/homeScreen'
import WelcomeScreen from 'screens/welcomeScreen'
import DetailScreen from 'screens/detailScreen'

const Stack = createNativeStackNavigator()
export default function index(theme:any) {
  return (
        <NavigationContainer>
          {/* Stack Navigator */}
          <Stack.Navigator initialRouteName='Welcome' screenOptions={{headerShown: false}}>
                {/* Screens */}
              <Stack.Screen name='Welcome' component={WelcomeScreen}/>
              <Stack.Screen name='Home' component={HomeScreen}/>
               <Stack.Screen name='RecipeDetail' component={DetailScreen}/>

          </Stack.Navigator>
        </NavigationContainer>
  )
}