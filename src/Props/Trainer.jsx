// import React from 'react'

// const Trainer = (bio) => {
//     console.log(bio)
//     let {tname,fun,age,isMarried,hasAttitude,hasKids,skills,address:{place,pincode}}=bio
//   return <>
//   <h1>TrainerName:{tname}</h1>
//    <h2>Title:{fun()}</h2>
//    <p>i am {age} years old</p>
//    <p>{isMarried?"yes,i am married":"I am searching for the groom"}</p>
//    <p>Attitude:{hasAttitude==undefined && "undefined"}</p>
//    <p>Kids:{hasKids==null && "Null"}</p>
//     <p>Skills:{skills.toString()}</p>
//     <p>place:{place}</p>
//     <p>pincode:{pincode}</p>



//   </>

// }

// export default Trainer
//&)without optimization

// import React from 'react'

// const Trainer = (props) => {
// console.log(props)
//   return <>
//   <h1>My name is :{props.tname}</h1>
//   <p>i am {props.age} years old</p>
//   <p>isMarried?:{props.isMarried?"Yes,i have a handsome husband":"currently,i am searching for a Beautiful groom "}</p>
// <p>hasBoyfriends:{props.hasBoyfriends==undefined && "undefined"}</p>
// <p>hasAttitude:{props.hasAttitude==null && "null"}</p>
// <p>skills:{props.skills.toString()}</p>
// <p>i am from {props.address.place} and the pincode is {props.address.pincode}</p>
// <button onClick={props.fun}>Click</button>


//   </>
  
// }

// export default Trainer

//!)with optimization

import React from 'react'

const Trainer = ({tname,age,isMarried,hasBoyfriends,hasAttitude,skills,fun,address:{place,pincode}}) => {
  return <>
 <h1>My name is :{tname}</h1>
  <p>i am {age} years old</p>
 <p>isMarried?:{isMarried?"Yes,i have a handsome husband":"currently,i am searching for a Beautiful groom "}</p>
 <p>hasBoyfriends:{hasBoyfriends==undefined && "undefined"}</p>
<p>hasAttitude:{hasAttitude==null && "null"}</p>
 <p>skills:{skills.toString()}</p>
<p>i am from {place} and the pincode is {pincode}</p>
<button onClick={fun}>Click</button>


  </>
  
}
export default Trainer