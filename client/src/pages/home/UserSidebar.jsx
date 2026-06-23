import React from 'react'
import { IoSearch } from "react-icons/io5";
import User from './User'
const UserSidebar = () => {
  return (
    <div className='max-w-[20rem]  h-screen flex flex-col'>
      <h1 className='bg-black rounded-lg mt-3 px-2 py-1 mx-2 text-[#7480FF] text-xl font-semibold'>GUP SHUP</h1>
       <div className='p-3 '>
        <label className="input input-bordered flex items-center gap-2">
        <input type="search"  required placeholder="Search" />
        <IoSearch />
</label>
        
        </div>
        <div className='h-full overflow-y-auto'>
      <User />
      <User />
     

        </div>
        <div className='h-[3rem] w-full flex items-center justify-between p-3'>
      <div className="avatar avatar-online avatar-placeholder">
  <div className="bg-neutral text-neutral-content w-10 mb-1 rounded-full">
    <img src="https://thehowler.org/wp-content/uploads/2018/01/roll-safe-meme-1.jpg" alt="" />
  </div>
</div>
  <button className="btn btn-primary btn-sm ">Logout</button>
        </div> 
    </div>
  )
}

export default UserSidebar