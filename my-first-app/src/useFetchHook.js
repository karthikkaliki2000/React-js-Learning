import React, { useEffect, useState } from 'react'

const useFetchHook = (URL) => {
   const [data,setData]=useState([]);
   const [loading,setLoading]=useState(false);
   const [isError,setIsError]=useState(false);

   const callApi= async (url)=>{
       setLoading(true);
       setIsError(false);
        try {
            const comingData=await fetch(url);
        const jsonData=await comingData.json();
        setData(jsonData);
        setLoading(false);
        } catch (error) {
            setLoading(false);
            setIsError(true);
            
        }
   }

   useEffect(()=>{
    callApi(URL);
   },[]);

   return [data,loading,isError];
}

export default useFetchHook