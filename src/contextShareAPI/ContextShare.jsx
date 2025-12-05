import React from 'react'
import { createContext, useState } from 'react'

//Context Creation
export const searchContext = createContext("")
function ContextShare({children}) {
    //Global State for holding searchKey
    const [searchKey, setSearchKey] = useState("")
  return (
    <div>
       <searchContext.Provider value={{searchKey,setSearchKey}}>
        {children}
       </searchContext.Provider>
    </div>
  )
}
export default ContextShare
