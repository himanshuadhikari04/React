import React from 'react'
import Section from './components/Section1/Section.jsx'
import Section2 from './components/Section2/Section2.jsx'
const App = () => {

  const users = [

  {img:"https://randomuser.me/api/portraits/men/32.jpg",
    into: "",
    tag: "Web developer",
  },
  
  {
    img:"",
    into: "",
    tag: "Designer",
  },
  
  {
    img:"",
    into: "",
    tag: "Photographer",
  }



  ]


  return (
    <div>

<Section users={users} />
<Section2 />  

    </div>
  )
}

export default App