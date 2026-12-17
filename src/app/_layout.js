import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppProvider, useApp } from '../context/AppContext';
import { useColors } from '../styles/theme';
function Routes(){const c=useColors();const {theme}=useApp();return <><StatusBar style={theme.mode==='dark'?'light':'dark'}/><Stack screenOptions={{headerStyle:{backgroundColor:c.bg},headerTintColor:c.text,headerShadowVisible:false,contentStyle:{backgroundColor:c.bg}}}><Stack.Screen name="index" options={{headerShown:false}}/><Stack.Screen name="(tabs)" options={{headerShown:false}}/><Stack.Screen name="MovieDetail" options={{title:'Movie details'}}/><Stack.Screen name="Settings" options={{title:'Settings'}}/></Stack></>;}
export default function RootLayout(){return <AppProvider><Routes/></AppProvider>;}
