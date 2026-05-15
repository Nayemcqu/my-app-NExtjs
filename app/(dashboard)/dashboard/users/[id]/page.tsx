import React from 'react'

const page =async  ({params}: { params:{id:string}}) => {

    const {id}=await params; 
  return (
    <div className='text-2xl'> user profile: {id}</div>
  )
}

export default page