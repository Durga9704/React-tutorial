//*example 1

// const ListOfData = () => {

//     let trainers=["Abbas","Rahul","Shubham","Ajit"]
//   return (
//     <div>
//         <h1>list of trainers</h1>
//         <ol>
//             {
//                 trainers.map((ele,ind)=>{
//                     return <li key={ind}>{ele}</li>

//                 })
//             }
//         </ol>
//         </div>
//   )
// }

// export default ListOfData

//!) example 2

// let ThingstodoOnSunday=["sleep","eat","Cricket","MOvies","Washing"]

// const ListOfData = () => {
//   return (
//     <div>
//         <h1>list of things to do on sunday</h1>
//         <ul type="Square">{
// ThingstodoOnSunday.map((ele,ind)=>{

//     return <li key={ind}>{ele}</li>

// })
// }
//         </ul>


//     </div>
//   )
// }

// export default ListOfData


//&)Example 3

let heroines = [
    {
      name: "Anushka Shetty",
      age: 43,
      hitMovie: "Arundathi",
      image: "https://static.toiimg.com/photo/115107038/115107038.jpg"
    },
    {
      name: "Samantha",
      age: 38,
      hitMovie: "Eega",
      image: "https://static.toiimg.com/thumb/115779914/115779914.jpg?height=746&width=420&resizemode=76&imgsize=72194"
    },
    {
      name: "Kajal Agarwal",
      age: 40,
      hitMovie: "Magadheera",
      image: "https://i.pinimg.com/564x/46/a4/62/46a462c4517baacd5198e7153c9340e0.jpg"
    }
  ]
 
  
  const ListOfData = () => {
    return (
      <div>
        <h1>list of heroines</h1>
<table border="1" rules="all " cellPadding="20" width="100%">
<thead>
    <tr>
        <th>SL.No</th>
        <th>Name</th>
        <th>Age</th>
        <th>HitMovie</th>
        <th>Image</th>
    </tr>
</thead>
<tbody>
{
    heroines.map((ele,ind)=>{
        return <tr key={ind}>
            <td>{ind+1}</td>
            <td>{ele.name}</td>
            <td>{ele.age}</td>
            <td>{ele.hitMovie}</td>
            <td><img src={ele.image} alt="ele.name" height="300px" width="300px"/></td>
        </tr>

    })
}
</tbody>

</table>

      </div>
    )
  }
  
  export default ListOfData