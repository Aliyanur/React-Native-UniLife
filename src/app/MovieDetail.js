import React from 'react';
import {useLocalSearchParams} from 'expo-router';
import {MovieDetailScreen} from '../screens/Screens';
export default function MovieDetailRoute(){const params=useLocalSearchParams();const movie={id:String(params.id||''),title:String(params.title||'Movie'),release_date:String(params.release_date||''),vote_average:Number(params.vote_average||0),overview:String(params.overview||''),poster_path:params.poster_path?String(params.poster_path):null};return <MovieDetailScreen route={{params:{movie}}}/>;}
