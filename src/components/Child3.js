import React, { useContext } from 'react'
import { UserContext } from '../App'
import { ThemeContext } from '../App'
import { MdDarkMode } from "react-icons/md";
import { MdOutlineDarkMode } from "react-icons/md";


const Child3 = () => {
    const user = useContext(UserContext)
    const {theme,setTheme} =useContext(ThemeContext)

    function HandleClick(){
        if(theme==='light')
        {
            setTheme('dark');
        }
        else
        {
            setTheme('light')
        }
    }

  return (
    <div>
      
      <button onClick={HandleClick}>
        {
            theme==='light'?<MdOutlineDarkMode/>:<MdDarkMode/>
        }
      </button>
      <div style={{color:"red"}}>
        Name:{user.name}
      </div>
      <div style={{color:"red"}}>
        Email:{user.email}
      </div>

    </div>
  )
}

export default Child3
