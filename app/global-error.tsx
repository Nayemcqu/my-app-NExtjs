"use client"

import React, { useEffect } from 'react'

const GlobalError = ({error,reset}:{

error:Error & {digest?:string}
reset:()=> void
}
) => {

useEffect(()=>{
console.error(error)
},[error])

  return (
      <html>
      <body>
        <div className="flex flex-col items-center justify-center h-screen">
          <h2 className="text-2xl font-bold">
            Something went wrong!
          </h2>

          <button
            onClick={() => reset()}
            className="mt-4 rounded bg-blue-500 px-4 py-2 text-white"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  )
}

export default GlobalError;