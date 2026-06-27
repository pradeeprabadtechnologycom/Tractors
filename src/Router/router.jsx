import { createBrowserRouter } from 'react-router-dom'
import Layout from '../components/Layout'
import Home from '../pages/Home'
import About from '../pages/About'
import Products from '../pages/Products'
import Contact from '../pages/Contact'
import Applications from '../pages/Applications'
import ConstructionPage from '../pages/ConstructionPage'
import MaterialPage from '../pages/MaterialPage'
import GraderPage from '../pages/GraderPage'
import AttachmentsPage from '../pages/AttachmentsPage'
import Machines from '../pages/Machines'
import AdminPanel from '../pages/AdminPanel'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '',
        element: <Home />
      },
      {
        path: 'about',
        element: <About />
      },
      {
        path: 'products',
        element: <Products />
      },
      {
        path: 'products/machines',
        element: <Machines />
      },
      {
        path: 'products/construction-equipments',
        element: <ConstructionPage />
      },
      {
        path: 'products/material-handling-equipment',
        element: <MaterialPage />
      },
      {
        path: 'products/motor-grader',
        element: <GraderPage />
      },
      {
        path: 'products/tractor-attachments',
        element: <AttachmentsPage />
      },
      {
        path: 'contact',
        element: <Contact />
      },
      {
        path: 'applications/:appId',
        element: <Applications />
      },
      {
        path: 'admin',
        element: <AdminPanel />
      },
      {
        path: '*',
        element: <Home />
      }
    ]
  }
])
