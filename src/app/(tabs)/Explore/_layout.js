import React from 'react';
import { Stack } from 'expo-router';
import { useColors } from '../../../styles/theme';
export default function ExploreLayout(){const c=useColors();return <Stack screenOptions={{headerStyle:{backgroundColor:c.bg},headerTintColor:c.text,headerShadowVisible:false,contentStyle:{backgroundColor:c.bg}}}><Stack.Screen name="index" options={{headerShown:false}}/><Stack.Screen name="Movies" options={{title:'Discover'}}/><Stack.Screen name="Quotes" options={{title:'Daily quotes'}}/><Stack.Screen name="Game" options={{title:'Tic-Tac-Toe'}}/></Stack>;}
