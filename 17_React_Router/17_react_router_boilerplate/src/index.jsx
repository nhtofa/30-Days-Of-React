import React from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Link, NavLink, Navigate, useParams } from 'react-router-dom'

function Home() {
  return <h1>30 Days Of React Router with React 19.2.7</h1>
}

function About() {
  return <h1>About 30 Days Of React</h1>
}

function Challenge() {
  const { day } = useParams()
  return <h1>Challenge day {day}</h1>
}

function Layout() {
  return (
    <div>
      <nav>
        <NavLink to='/'>Home</NavLink>{' '}
        <NavLink to='/about'>About</NavLink>{' '}
        <Link to='/challenges/17'>Day 17</Link>
      </nav>
    </div>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'challenges/:day', element: <Challenge /> },
      { path: '*', element: <Navigate to='/' replace /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(<RouterProvider router={router} />)
