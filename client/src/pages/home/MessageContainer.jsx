import React from 'react'
import User from './User'
import Message from './Message'
import { IoMdSend } from "react-icons/io";
const MessageContainer = () => {
  return (
    <div className='h-screen w-full flex flex-col'>
    <div className='border-b p-3 border-b-white/10'>
      <User />
     </div>
     <div className='h-full overflow-y-auto p-3'>
      <Message />
     </div>
     <div className='w-full p-3 flex gap-2 p-'>
      <input type="text" placeholder="type your text here" className="input input-primary w-full" />
    <button className="btn btn-square btn-primary">
      <IoMdSend />
</button>
     </div>
      </div>
  )
}

export default MessageContainer