import React from 'react';
import { Tabs } from 'expo-router';
import { useColors } from '../../styles/theme';
import { AppIcon } from '../../components/common/UI';
const icons={Home:'home-outline',Tasks:'checkbox-outline',Explore:'compass-outline',Favorites:'heart-outline',Profile:'person-circle-outline'};
export default function TabLayout(){const c=useColors();return <Tabs initialRouteName="Home" screenOptions={({route})=>({headerShown:false,tabBarStyle:{backgroundColor:c.surface,borderTopColor:c.line,height:68,paddingTop:7,paddingBottom:8},tabBarActiveTintColor:c.primary,tabBarInactiveTintColor:c.muted,tabBarLabelStyle:{fontSize:10,fontWeight:'700'},tabBarIcon:({color,focused})=><AppIcon name={focused?icons[route.name].replace('-outline',''):icons[route.name]} size={21} color={color}/>})}><Tabs.Screen name="Home" options={{title:'Home'}}/><Tabs.Screen name="Tasks" options={{title:'Tasks'}}/><Tabs.Screen name="Explore" options={{title:'Explore'}}/><Tabs.Screen name="Favorites" options={{title:'Saved'}}/><Tabs.Screen name="Profile" options={{title:'Profile'}}/></Tabs>;}
