import React from 'react'
import { GulabJamunContext, IcecreamContext } from './Instamart'

const Dilsukhnagar = () => {
    let data1=useContext(IcecreamContext)
    let data2=useContext(GulabJamunContextContext)
  return (
    <div>Dilsukhnagar-{data1}-{data2}</div>
  )
}

export default Dilsukhnagar