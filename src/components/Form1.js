import React, { useContext } from 'react'
import { FormContext } from '../App'
const Form1 = () => {
    const {formdata,setFormdata} =useContext(FormContext);

    const ChangeHandler=(e)=>{
        setFormdata((prevstate)=>({
            ...prevstate,
            [e.target.name]:e.target.value
        }))
    }
    function SubmitHandler(e){
      e.preventDefault();
      console.log("formdata",formdata);
    }
    
  return (
    <form onSubmit={SubmitHandler}>
          <input type='text' name='name' placeholder='Enter name' onChange={ChangeHandler}/>
          <br>
          </br>
          <input type='email' name='email' placeholder='Enter Email' onChange={ChangeHandler}/>
          <br>
          </br>
          <input type='text' name='contact' placeholder='Enter Phone no' onChange={ChangeHandler}/>
          <button type='submit'>Submit</button>



    </form>
  )
}

export default Form1
