import React, { useEffect } from 'react'

const useTitleHook = (count) => {
   useEffect(()=>{
    document.title=`count - ${count}`;
   },[count])
}

export default useTitleHook