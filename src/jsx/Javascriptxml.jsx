//Jsx
// const Javascriptxml=()=>{
//     return <h1>Jsx stands for JAVASCRIPTXML</h1>
// }
// export default Javascriptxml

//Rules of Jsx
//1)Multiple JSX elements must be enclosed in a single parent
// const Javascriptxml=()=>{
//     return <div>
//     <h1>JSX</h1>
//     <p>Jsx stands for JAVASCRIPTXML</p>
//     </div>
    

// }
// export default Javascriptxml

//1st way of creating a Fragment
// import React from 'react'

// const Javascriptxml = () => {
//   return<React.Fragment>
//     <h1>hello chinni</h1>
//     <p>hello everyone</p>
//   </React.Fragment>
  
// }

// export default Javascriptxml

//2nd way of creating a fragment
// import React from 'react'

// const Javascriptxml = () => {
//   return<>
//   <h1>hello bangaram</h1>
//   <p>voti chesthunnav amma</p>
//   </>
  
// }

// export default Javascriptxml

//2)Unpaired Tags(JSX Elements) must be closed properly

// import React from 'react'

// const Javascriptxml = () => {
//   return <>
//   <input></input>
//   <img src="favicon.svg"/>
//   <img src="favicon.svg"></img>
//   </>
// }

// export default Javascriptxml


//3)Attributes like for and class should be replaced with htmlFor and className
// import React from 'react'

// const Javascriptxml = () => {
//   return <>
// <label htmlFor="name">Name:</label>
// <input type="text" id="name" className="nameField"/>

//   </>
// }

// export default Javascriptxml

//4)JSX Elements must always be written in Lowercase
// import React from 'react'

// const Javascriptxml = () => {
//   return <>
//   <h1>Happy ramdan</h1>

//   </>
// }

// export default Javascriptxml
//(21/03/26)
//Expressions


const Javascriptxml = () => {

  let firstname="Naga"
  let lastname="durga"
  let mul=(a,b)=>a*b
  let isMarried=false
  let address={
    place:"Chaitanyapuri",
    pincode:500065
  }
  let {place,pincode}=address
  return <>
  
  <h1>my fullname is: {firstname} {lastname}</h1>
  <p>my age is {mul(7,3)}</p>
  <p>my skills are : {["Singing","Dancing"].toString()}</p>
  <p>{isMarried?"I am having a beautiful Husband":"Currently i am searching for a groom"}</p>
  <p> I stay in {place} and its pincode is {pincode}</p>

  </>
}

export default Javascriptxml