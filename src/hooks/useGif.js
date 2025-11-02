import React from 'react'
import { useState } from 'react'
import axios from "axios";
import { useEffect } from 'react';



function useGif(tag) {
    
    const [loading,setLoading]= useState(false)
    const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;
    const [gif ,setGif] = useState('')
    const url=`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`;
    // const randomTagurl=`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${tag}`;
    async function fetchData (){
    setLoading(true);
    let {data}= await axios.get(tag ?(`${url}&tag=${tag}`) : (url));
    console.log(data);
    const imagesource = data.data.images.downsized.url;
    console.log(imagesource);
    setGif(imagesource)
    setLoading(false)
    
    
  
    

  }
  useEffect ( () =>{
    fetchData();

  },[])

  return {gif,loading,fetchData};

}

export default useGif