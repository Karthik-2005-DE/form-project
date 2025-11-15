import React from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
  const Navigate = useNavigate();
  const navFrom = () =>{
    Navigate('/Form')
  }
  return (
    <div className='p-6'>
      <h1 className=' text-3xl font-bold text-center mb-4'>Welcome To Home🏠</h1> <br /> 
      <p className='text-lg leading-relaxed text-gray-700 text-center max-w-3xl mx-auto'>This platform allows you to easily add, manage, and view user details in a simple and organised way. You can fill out the form to submit user information, explore the list of added users, and check individual user details anytime. Our goal is to make data handling smooth, fast, and user-friendly. Navigate using the menu above and get started!</p> <br />
      <div className='text-center'>
      <button onClick={navFrom} className='bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-lg shadow-mb  transition-all'   > From
       
      </button>
      </div>

    </div>
  )
}

export default Home