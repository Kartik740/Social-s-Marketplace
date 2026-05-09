import React from 'react'

const Title = ({title,description}) => {
  return (
    <div className='flex flex-col items-center mb-8'>
      <h2 className='text-2xl font-bold text-gray-800'>{title}</h2>
      <p className='text-slate-600 max-w-[500px]'>{description}</p>
    </div>
  )
}

export default Title