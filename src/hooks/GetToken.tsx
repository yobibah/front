import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

export default  function useToken() {

  const [token,setToken]=useState<string | null>(null)
  const [loading, setLoading]= useState(true)


  useEffect(()=>{

     const VerifierToken= async ( ) =>{
    try{
     const recupToken = await AsyncStorage.getItem('token');
      setToken(recupToken);

    }catch(err){
      console.log('une lors de la recuperation du token',err)
    }
    finally{
      setLoading(false)
    }

  }
  VerifierToken()
  },[])
   return { token, loading };
}