import React from 'react'
import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useChat } from '../hooks/useChat'

const Dashboard = () => {
    const user = useSelector((state) => state.auth.user);
  console.log(user)
   
  const chat = useChat();
  
  useEffect(() => {
    chat.intializeSocket();
  }, [])
  
  return (
      <div>Dashboard</div>
      
  )
}

export default Dashboard