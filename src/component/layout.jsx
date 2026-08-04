import ract from 'react'
import Nav from './nav.jsx'
import { Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <>
      <Nav />
      <Outlet />
    </>
  )
}