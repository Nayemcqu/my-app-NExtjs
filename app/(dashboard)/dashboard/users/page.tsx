import Link from 'next/link'
import React from 'react'

const page =() => {
  return (
    <div>
      <h1> users dashboard page</h1>
      
<ul className='mt-10'> 

<li >
  <Link href="/dashboard/users/1">
   users 1
  </Link>
</li>

<li >
  <Link href="/dashboard/users/2">
   users 2
  </Link>
</li>
<li >
  <Link href="/dashboard/users/3">
   users 3
  </Link>
</li>
<li >
  <Link href="/dashboard/users/4">
   users 4
  </Link>
</li>

</ul>

      </div>
  )
}

export default page