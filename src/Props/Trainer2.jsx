import React from 'react'

const Trainer2 = (bio) => {
    console.log(bio)
    let {tname,fun,age,isMarried,hasAttitude,hasKids,skills,address:{place,pincode}}=bio
  return <>
  <h1>TrainerName:{tname}</h1>
   <h2>Title:{fun()}</h2>
   <p>i am {age} years old</p>
   <p>{isMarried?"yes,i am married":"I am searching for the groom"}</p>
   <p>Attitude:{hasAttitude==undefined && "undefined"}</p>
   <p>Kids:{hasKids==null && "Null"}</p>
    <p>Skills:{skills.toString()}</p>
    <p>place:{place}</p>
    <p>pincode:{pincode}</p>



  </>

}

export default Trainer2