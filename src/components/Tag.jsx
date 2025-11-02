import axios from "axios";
import { useEffect, useState } from "react";
import Spinner from "./Spinner";
import useGif from "../hooks/useGif";

export default function Tag() {
  const [tag ,setTag] = useState('car')
  const {gif,loading,fetchData} = useGif(tag);

  return <div className=" w-1/2.3  mb-[15px] bg-blue-400 rounded-lg border border-black
       flex flex-col items-center gap-y-5 mt-[15px]">

    <div className=" flex flex-col items-center">
      <h1 className=" text-2xl underline uppercase font-bold text-yellow-300 "> A Random {tag} gif </h1>
      
      {
        loading?(<Spinner/>):(<img src={gif} width={450}/>)
      }

      <input
       className=" w-10/12 text-lg py-3 rounded-md mb-[30px] mt-[30px] text-center" 
       placeholder="search ghif" 
       onChange={(event)=>setTag(event.target.value)}
       value={tag}/>
      
      
      <button onClick={() => fetchData()} className=" text-yellow-300 w-10/12 bg-white opacity-[30%]text-lg py-2 rounded-lg mt-auto">Generate</button>
    </div>
  </div>;
}
