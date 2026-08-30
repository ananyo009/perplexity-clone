import React from 'react'
import { RouterProvider } from 'react-router'
import { router } from './Router/router'
import { useEffect } from 'react'
import { useAuth } from './features/auth/hook/useAuth'

const App = () => {

  const auth = useAuth();
  //hydration
  useEffect(() => {
     auth.handlegetme()
  },[])
  return (
   <RouterProvider router={router}/>
  )
}

export default App