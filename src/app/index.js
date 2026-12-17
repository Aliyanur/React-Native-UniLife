import React,{useEffect} from 'react';
import {Animated} from 'react-native';
import {useRouter} from 'expo-router';
import {useApp} from '../context/AppContext';
import {SplashScreen} from '../screens/Screens';
export default function Index(){const router=useRouter();const {hydrated}=useApp();const [opacity]=React.useState(()=>new Animated.Value(0));const [scale]=React.useState(()=>new Animated.Value(.9));useEffect(()=>{Animated.parallel([Animated.timing(opacity,{toValue:1,duration:550,useNativeDriver:true}),Animated.spring(scale,{toValue:1,useNativeDriver:true})]).start();},[opacity,scale]);useEffect(()=>{if(hydrated){const timer=setTimeout(()=>router.replace('/(tabs)/Home'),900);return()=>clearTimeout(timer);}},[hydrated,router]);return <Animated.View style={{flex:1,opacity,transform:[{scale}]}}><SplashScreen/></Animated.View>;}
