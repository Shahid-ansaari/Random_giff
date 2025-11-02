import axios from "axios";
import { useEffect, useState } from "react";
import Spinner from "./Spinner";
import useGif from "../hooks/useGif";

export default function Random() {


  // const [loading,setLoading]= useState(false)
  // const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;
  // const [Gif ,setGif] = useState('')
  // async function fetchData (){
  //   setLoading(true);
  //   const url=`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`;
  //   let {data}= await axios.get(url);
  //   console.log(data);
  //   const imagesource = data.data.images.downsized.url;
  //   console.log(imagesource);
  //   setGif(imagesource)
  //   setLoading(false)
    
    
  
    

  // }
  // useEffect ( () =>{
  //   fetchData();

  // },[])
  const {gif,loading,fetchData} = useGif();
  function clickHandler (){
    fetchData();

  }
  return <div className=" w-1/2.3 mt-[15px] mb-[15px] bg-green-400 rounded-lg border border-black
       flex flex-col items-center gap-y-5 mt-[15px]">

    <div className=" flex flex-col items-center">
      <h1 className=" text-2xl underline uppercase font-bold text-yellow-300 "> A Random gif </h1>
      
      {
        loading?(<Spinner/>):(<img src={gif} width={400}/>)
      }
      
      
      <button onClick={clickHandler} className=" text-yellow-300 w-10/12 bg-white opacity-[30%]text-lg py-2 rounded-lg mt-auto">Generate</button>
    </div>
  </div>;
}
