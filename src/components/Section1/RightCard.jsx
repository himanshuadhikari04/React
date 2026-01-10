import React from 'react'

const RightCard = () => {
  return (
    <div className='h-full shrink-0 w-80 overflow-hidden relative rounded-4xl '>

    <img className='h-full w-full object-cover rounded-4xl' src="https://images.unsplash.com/photo-1521898284481-a5ec348cb555?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />

<div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
    <h2 className='rounded-full text-2xl font-semibold flex h-10 w-10 justify-center bg-white items-center'>1</h2>
    <div >
<p className='text-xl leading-relaxed text-white mt-50'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquid voluptatum obcaecati aut minus commodi sint!</p>
    </div>
    <div className='flex justify-between'>
        <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-medium text-medium">Satisfied</button>
        <button className="bg-blue-600 text-white px-3 py-2 rounded-full font-medium text-medium"><i className="ri-arrow-right-line"></i></button>
    </div>
</div>

    </div>
  )
}

export default RightCard