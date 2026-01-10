import React from 'react'
import RightCard from './RightCard'



const RightContent = (props) => {
  return (
    <div className='h-full flex overflow-x-auto flex-nowrap gap-5 w-2/3 p-6 bg-blue-50'>

{props.users.map(function(key, index){
  
return <RightCard key={index} user={key} />;

})};

    </div>
  )
}

export default RightContent