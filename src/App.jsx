import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider
} from 'react-router-dom'

import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage'

export default function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      //<Route path="/" element={<MainLayout />} >
        <Route path='/' element={<HomePage />} />
      //</Route> 
    )
  )

  return <RouterProvider router={router} />
}