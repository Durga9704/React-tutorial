
//&)Example1
// import {useState} from 'react'


// const State = () => {

//     let [count,setCount]=useState(0)

//     let handleIncrement=()=>{
//         setCount(count+1)
//     }

//      let handleDecrement=()=>{
//         setCount(count-1)
//     }
//  let handleReset=()=>{
//         setCount(0)
//     }
//   return (
//     <>
// <h1>Counter Task</h1>
// <h1>{count}</h1>
// <button onClick={handleIncrement}>Increment</button>
// <button onClick={handleDecrement}>Decrement</button>
// <button onClick={handleReset}>Reset</button>

//     </>
//   )
// }

// export default State

//!)Example2

// import  { useState } from 'react'

// const State = () => {
//     let [sub,setSub]=useState("________")

//     let handleSubject1=()=>{
//         setSub("Html")

//     }
    
//     let handleSubject2=()=>{
//         setSub("CSS")

//     }
//     let handleSubject3=()=>{
//         setSub("JavaScript")

//     }
//     let handleSubject4=()=>{
//         setSub("ReactJs")

//     }
//   return (
//     <>
// <h1>Frontend Subjects:{sub}</h1>
// <button onClick={handleSubject1}>Subject1</button>
// <button onClick={handleSubject2}>Subject2</button>
// <button onClick={handleSubject3}>Subject3</button>
// <button onClick={handleSubject4}>Subject4</button>

//     </>
//   )
// }

// export default State

//!)Example3

// import React, { useState } from 'react'

// const State = () => {
//     const[isDark,setIsDark]=useState(false)
//     const handleClick=()=>{
//         setIsDark(!isDark)
//     }
//   return (
//     <div>

//         <button onClick={handleClick}>{isDark?"light🌅":"Dark🌒"}</button>
//     </div>
//   )
// }

// export default State


//^)Example4
// import React, { useState } from 'react'

// const State = () => {
//     const [fruits,setFruits]=useState(["Banana","mango","cherry","berry"])
//     const handleAdd=()=>{
//         setFruits([...fruits,"Apple"])
//     }

//      const handleRemove=()=>{
//         setFruits(fruits.filter((ele)=>ele!="Apple"))
//     }
//     const handleUpdate=()=>{
//         setFruits(fruits.map((ele) => ele == "mango" ? "mango 👑" : ele))
//                 }

//   return (
//     <>
//     {
//         fruits.map((ele,ind)=><h1 key={ind}>{ele}</h1>)
//     }
//     <button onClick={handleAdd}>Add Apple</button>
//     <button onClick={handleRemove}>Remove Apple</button>
//     <button onClick={handleUpdate}>Update Mango</button>
//     </>
//   )
// }

// export default State

//^example5


// import React, { useState } from 'react'

// const State = () =>{
//    const[c,sc]  =useState({count:0})

// const handleClick=()=>{
//     sc({...c,count:c.count+1})
// }
//   return (
//     <div>
//     <h1>{c.count}</h1>
//         <button onClick={handleClick}>Click</button>
//     </div>
//   )
// }

// export default State


//!)example 6
import React,{useState} from 'react'

const State = () => {
    const[movies,setMovies]=useState([
        {id:1,
            moviename:"Arundathi",
            ratings:7
        },{
            id:2,
            moviename:"Panchakshari",
            ratings:8
        },
        {
            id:3,
            moviename:"BAHUBALI",
            ratings:6
        }

    ]

    )

    const handleonClick=()=>{
        setMovies(
            movies.map((ele)=>{
                if(ele.moviename=="Arundathi"){
                    return {...ele,ratings:9}
                }
                else{
                    return ele

                }
            })
        )

    
    }
  return (
    <div>
        {
        movies.map((ele)=>
        <div key={ele.id}> 
        <h3>NAME:{ele.moviename} </h3>
        <h4>Ratings:{ele.ratings}</h4>
         <h4>
            Ratings: {"⭐".repeat(Math.round(ele.ratings))}
          </h4><hr></hr>
        </div>
     )
     }
<button onClick={handleonClick}>update Rating</button>
    </div>
    
  )
}

export default State