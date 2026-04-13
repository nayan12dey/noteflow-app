import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from 'react-router'
import Notes from './pages/notes/Notes.jsx'
import { RouterProvider } from 'react-router/dom'
import RootLayout from './layout/RootLayout.jsx'
import Homepage from './pages/homepage/Homepage.jsx'


const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout></RootLayout>,
    children: [
      {
        index: true,
        element: <Homepage></Homepage>
      },
      {
        path: ""
      }
    ]
  },
  
])




createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router} />
  </StrictMode>,
)
