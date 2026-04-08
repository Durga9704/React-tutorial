import React from 'react'

const Cart = ({items}) => {
  return (
<div>
    <ol>
        {
            items.map((ele,ind)=>{
                return <li key={ind}>{ele}</li>

            })
        }
    </ol>
    {
        items.length>0 && <p>you have {items.length} items in your cart</p>
    }
</div>

  )
}

export default Cart
