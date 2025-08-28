import React from 'react'
import Nav from './components/Nav'
import Text from './components/Text'
import Back from './components/Back'
import Handing from './components/Handing'
import Icon from './components/Icon'


export const App = () => {
  return (
    
    <div className='overflow-hidden   h-[100%] w-[100%]' >
      <Nav/>
      <Text/>
      <Back/>
      <Handing/>
      <Icon/>
       


    </div>
  )
}
export default App