// import React, { createContext, useState } from 'react'
// import Child1 from './components/Child1';

// const UserContext = createContext();

// const ThemeContext =createContext();
// const App = () => {

//     const [user,setUser]=useState({
//       name:"shubham",
//       email:"shubham66@gmail.com"
//     })
//     const [theme,setTheme]=useState('light')
//   return (
//     <>
//     <UserContext.Provider value={user}> 
         
//     <ThemeContext.Provider value={{theme,setTheme}}>
//       <div id='container' style={{backgroundColor:theme==='light'?"black":"aliceblue"}}>
//       <Child1/>
//       </div>
      
//     </ThemeContext.Provider>
//     </UserContext.Provider>
   

       
        
//     </>
//   )
// }

// export default App;
// export {UserContext}
// export {ThemeContext}

// import React, { createContext, useState } from 'react'
// import Form1 from './components/Form1';
  
// const FormContext= createContext();


// const App = () => {

//   const [formdata,setFormdata] =useState({
//     name:"",
//     email:"",
//     contact:""
//   })
//   return (
//     <>
//       <FormContext.Provider value={{formdata,setFormdata}}>
//         <Form1/>
//       </FormContext.Provider>
//     </>
//   )
// }

// export default App
// export {FormContext}

import React, { createContext, useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';

// Create contexts
const ThemeContext = createContext();
const AuthContext = createContext();

const App = () => {
  // Theme state
  const [theme, setTheme] = useState('light');
  // Auth state
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn }}>
        <div
          style={{
            backgroundColor: theme === 'light' ? '#f9f9f9' : '#333',
            color: theme === 'light' ? '#000' : '#fff',
            minHeight: '100vh',
            padding: '20px',
          }}
        >
          <Navbar />
          <Dashboard />
        </div>
      </AuthContext.Provider>
    </ThemeContext.Provider>
  );
};

export default App;
export { ThemeContext, AuthContext };


