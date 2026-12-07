import axios from 'axios'
import React, { useEffect, useState } from 'react'

let dummyurl = [
  {
    id:1,
    originalUrl:"https://classroom.sheryians.com/platform/video?batchId=69b2c629d92ec16308d1a4c8&moduleId=6a800f666ac08c129f62bc52&submoduleId=6aab7f12bf59ace2e4c27af8&contentId=6aab7ef6d5f582d0c44d2970",
    shortCode:"7B4Egv",
    clicks:5
  },
  {
    id:2,
    originalUrl:"https://classroom.sheryians.com/platform/video?batchId=69b2c629d92ec16308d1a4c8&moduleId=6a800f666ac08c129f62bc52&submoduleId=6aab7f12bf59ace2e4c27af8&contentId=6aab7ef6d5f582d0c44d2970",
    shortCode:"7B4Egv",
    clicks:7
  },
  {
    id:3,
    originalUrl:"https://classroom.sheryians.com/platform/video?batchId=69b2c629d92ec16308d1a4c8&moduleId=6a800f666ac08c129f62bc52&submoduleId=6aab7f12bf59ace2e4c27af8&contentId=6aab7ef6d5f582d0c44d2970",
    shortCode:"7B4Egv",
    clicks:6
  },
]
const App = () => {
const [urls,setUrls] =  useState(dummyurl)
const [inputValue,setInputValue]=useState("")
const [currentUrl,setCurrentUrl] = useState(null)

async function fetchurl(){
 let response  =  await  axios.get(`http://localhost:5173/api/url`)
 const responseData = response.data
 setUrls(responseData.data.urls )
 console.log(responseData)
}


async function createshorturl(){
 const response =  await axios.post("http://localhost:5173/api/url",{
    url:inputValue
  })
  setCurrentUrl({
    originalUrl:response.data.data.originalUrl,
    shortCode:response.data.data.shortCode
  })
  fetchurl()
}

  async function deleteUrl(id) {
    await axios.delete(`http://localhost:5173/api/url/${id}`)

    fetchurl()
  }

async function copyUrl(shortCode) {
  const shortUrl = `http://localhost:3000/${shortCode}`

  await navigator.clipboard.writeText(shortUrl)

  alert("URL copied!")
}
useEffect(()=>{
  fetchurl()
},[])




  return (
    <main className='min-h-screen bg-gray-50 px-4 py-10 sm:px-6'>

      <div className='mx-auto flex w-full max-w-4xl flex-col gap-8 '>
         <h1 className="text-center text-3xl font-bold tracking-tight text-gray-800">
          URL SHORTNER
        </h1>
       
        <div className="flex w-full flex-col gap-3 sm:flex-row">
          
          <input
            type="text"
            placeholder="Enter a URL"
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />

          <button
            className="rounded-lg bg-orange-600 px-6 py-3 font-medium text-white transition hover:bg-orange-700 active:scale-95"
            onClick={createshorturl}
          >
            Shorten
          </button>

        </div>
        <div className="flex flex-col gap-3">
          {
            urls.map(url=>{
       return(
        <div className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
                key={url._id}>
          <a href={`http://localhost:3000/${url.shortCode}`}
          target="_blank"
          className="font-semibold text-orange-600 hover:underline sm:w-24"
          >{url.shortCode}</a>
           <p className='min-w-0 flex-1 truncate text-sm text-gray-600'>{url.originalUrl}</p>
           <p className="text-sm font-medium text-gray-700">{url.clicks}</p>
           <div className='flex gap-2'>
                <button className='rounded-md bg-orange-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-orange-600'
               onClick={()=>copyUrl(url.shortCode)}
               >copy</button> 
            <button className='rounded-md bg-red-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-600'
            onClick={()=>deleteUrl(url._id)}
            >delete</button>
           </div>
            
        </div>
       )
            })
          }
         
        </div>
</div>
    </main>
  )
}

export default App
