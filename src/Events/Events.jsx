
//^)onClick

// import React from 'react'

// const Events = () => {
//     let handleclick=()=>{
//         alert("Clicked ...")
//     }
//   return (
//     <div>
//         <button onClick={handleclick}>Click</button>
//     </div>
//   )
// }

// export default Events

//*)onClick(Passing arguments)
// import React from 'react'

// const Events = () => {
//     let handleclick=(name)=>{
//         alert(name)
//     }
//   return (
//     <div>
//         <button onClick={()=>handleclick("Chinni")}>Click</button>
//     </div>
//   )
// }

// export default Events


//&)onChange

// import React from 'react'

// const Events = () => {
//     let handlechange =(e)=>{
//         console.log(e.target.value)
//     }

//   return (
//     <div>
//         <input type="text" onChange={handlechange}></input>
//     </div>
//   )
// }

// export default Events

//*)onSubmit

const Events = () => {
    let handlesubmit=(e)=>{
        e.preventDefault()
        console.log("form submitted")
    }
  return (

        <form onSubmit={handlesubmit}>
         <input type="password" placeholder="enter your password"/><br></br><br></br>
        <input type="email" placeholder="enter your email"/><br></br><br></br>
        <input type="submit" value="Login"/>
        </form>
    
  )
}

export default Events
