import React from 'react'

const User = () => {
  return (
    <div className='flex gap-5 items-center p-2'>
<div className="avatar">
  <div className="ring-primary ring-offset-base-100 w-13  rounded-full ring-2 ring-offset-2">
    <img src="https://cdn-useast1.kapwing.com/static/templates/monkey-thinking-meme-template-27--kClqt8PzKNph-regular.jpg" />
  </div>
</div>
<div>
    <h2 className='line-clamp-1'>Fullname</h2>
    <p className='text-xs'>Username</p>
</div>
    </div>
  )
}

export default User