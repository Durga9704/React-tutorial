// import React from 'react'
// import Validpassword from './Validpassword'
// import InvalidPassword from './InvalidPassword'
//!)using if -else
// const Password = ({isPasswordValid}) => {
// if (isPasswordValid){
//     return <Validpassword></Validpassword>
// }
// else{
//     return <InvalidPassword></InvalidPassword>
// }
  
// }
w
// export default Password


//^)using Ternary operator

import React from 'react'
import Validpassword from './Validpassword'
import InvalidPassword from './InvalidPassword'



const Password = ({isPasswordValid}) => {
  return <>
    {isPasswordValid? <Validpassword></Validpassword>:<InvalidPassword></InvalidPassword>}
  </>
}

export default Password

