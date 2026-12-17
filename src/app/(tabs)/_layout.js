import React from 'react';
import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { useColors } from '../../styles/theme';
const icons={Home:'⌂',Tasks:'▤',Explore:'✦',Favorites:'♡',Profile:'◉'};
export default function TabLayout(){const c=useColors();return <Tabs initialRouteName="Home" screenOptions={({route})=>({headerShown:false,tabBarStyle:{backgroundColor:c.surface,borderTopColor:c.line,height:65,paddingTop:6,paddingBottom:8},tabBarActiveTintColor:c.primary,tabBarInactiveTintColor:c.muted,tabBarLabelStyle:{fontSize:10,fontWeight:'700'},tabBarIcon:({color})=><Text style={{fontSize:18,color}}>{icons[route.name]||'•'}</Text>})}><Tabs.Screen name="Home" options={{title:'Home'}}/><Tabs.Screen name="Tasks" options={{title:'Tasks'}}/><Tabs.Screen name="Explore" options={{title:'Explore'}}/><Tabs.Screen name="Favorites" options={{title:'Saved'}}/><Tabs.Screen name="Profile" options={{title:'Profile'}}/></Tabs>;}
