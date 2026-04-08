//COMPONENTS
//CLASS BASED COMPONENT
// import React from "react"
// class App extends React.Component{
//     render(){
//         console.log(this)
//         return<h1>I"m class Based Component</h1>
//     }
// }
// export default App

// import Javascriptxml from "./jsx/Javascriptxml"

// //FUNCTION BASED COMPONENT
// const App=()=>{
    
//     return <Javascriptxml></Javascriptxml>
// }
// export default App

//&)with optimization
// import Trainer from './Props/Trainer'


// const App = () => {
//   return <>
//   {/* //*without optimization */}
//   {/* <Trainer tname="Naga durga" fun={()=>"goddess of snakes"} age={21} isMarried={false} hasAttitude={undefined} hasKids={null} skills={["JAVA","WEB","SQL"]} address={{place:"chaitanyapuri",pincode:500060}} />
    
    
//   <Trainer2 tname="Chinni" fun={()=>"goddess of snakes"} age={21} isMarried={false} hasAttitude={undefined} hasKids={null} skills={["JAVA","WEB","SQL"]} address={{place:"chaitanyapuri",pincode:500060}}/>
//     */}
//     <Trainer 
//     tname="Durga"
//     age={21}
//     isMarried={false}
//     hasBoyfriends={undefined}
//     hasAttitude={null}
//     skills={["singing","Dancing","Eating"]}
//     fun={()=>console.log("Java full stack developer")}
//     address={{place:"Tadepalligudem",pincode:500065}}



//     />
//   </>

// }
// export default App


// //!)without optimization
// import Trainer from './Props/Trainer'


// let trainer1={
//   tname:"Chinni",
//   age:21,
//   isMarried:false,
//   hasBoyfriends:undefined,
//   hasAttitude:null,
//   skills:["dancing","singing","eating"],
//   fun:()=>{console.log("java full stack developer")},
//   address:{place:"chaitanyapuri",pincode:50065}

// }

// let trainer2={
//   tname:"Manga",
//   age:38,
//   isMarried:true,
//   hasBoyfriends:undefined,
//   hasAttitude:null,
//   skills:["dancing","singing","Cooking"],
//   fun:()=>{console.log("java full stack developer")},
//   address:{place:"Tadepalligudem",pincode:534166}

// }

// const App = () => {
//   return <>
//   <Trainer {...trainer1}/>
//   <Trainer {...trainer2}/>

//   </>
// }

// export default App

//*)25/3/26
//!)props Children

// import React from 'react'
// import Food from './Props/Food'

// const App = () => {
//   return <>
//   <Food item="Chicken Biryani">
//     <img src="Favicon.svg" alt="favicon" height="300" width="400"></img>
//   </Food>
//   </>
// }

// export default App

//*PROPS DRILLING
// import React from 'react'

// import Anr from "./Props/Propsdrilling.jsx/Anr"
// const App = () => {
//   return <>
//   <Anr></Anr>
//   </>
// }

// export default App

//!)list rendering

// import React from 'react'
// import ListOfData from './ListRendering/ListOfData'

// const App = () => {
//   return (
//     <div>
//       <ListOfData></ListOfData>
//     </div>
//   )
// }

// export default App

//^)Conditional Rendering

// import React from 'react'
// import Password from "./ConditionalRendering/Password"
// import Cart from './ConditionalRendering/Cart'

// const App = () => {
//   return <>
//   <Password isPasswordValid="true"></Password>
//   <Cart items={["Chocolate","Chips","Waffers","Biscuits"]}></Cart>
//   </>
    
// }

// export default App



//*)Events
// import React from 'react'
// import Events from './Events/Events'

// const App = () => {
//   return (
//     <>
//     <Events></Events>
//     </>
//   )
// }

// export default App

//*Hooks-useState()
// import React from 'react'
// import State from './useState/State'

// const App = () => {
//   return (
//    <>
//    <State></State>
//    </>
//   )
// }

// export default App

//^)Hooks-useContext()

import React from 'react'
import { GulabJamunContext, IcecreamContext } from './useContext/Instamart'
import Lbnagar from './useContext/Lbnagar'

const App = () => {
  return (
    <>
 
 <IcecreamContext value="ButterScotch">
  <Lbnagar/>
 </IcecreamContext>
  </>
  )
}

export default App