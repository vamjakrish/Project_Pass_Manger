import React from 'react'

const Nabvar = () => {
  return (
    <nav className="bg-slate-800 text-white">
      <div className="mycontainer flex justify-between items-center px-4 py-5 h-16 ">
        <div className="logo font-bold text-2xl">
          <span className='text-green-500'> &lt;</span>
          Pass
          <span className='text-green-500'>OP/&gt;</span>
        </div>

        <button onClick={() => window.open("https://github.com/vamjakrish", "_blank")} className='bg-green-700 text-white my-5 rounded-full flex justify-between items-center ring-white ring-1'>
          <img className='invert p-1 w-10' src="icons/github.svg" alt="github" />
          <span className='font-bold px-2'>GitHub</span>
        </button>
      </div>
    </nav>
  )
}

export default Nabvar
