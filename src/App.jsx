import Random from "./components/Random"
import Tag from "./components/Tag"


export default function App() {


  return (
    <div className=" w-full h flex flex-col background " >
      <h1 className=" bg-white  w-full text-center mt-[40px] ml-[25px] mr-[25px] px-10 py-2 text-3xl rounded-lg">Randome Gifs</h1>
      <div className=" flex flex-col">
      </div>
      <div className=" flex flex-col w-full items-center gap-y-10 mt-[30px] ">
        <Random/>
        <Tag/>
      </div>
    </div>

  )
}
