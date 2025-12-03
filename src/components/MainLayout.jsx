import {Outlet} from 'react-router-dom'
import Header from './Header.jsx'
import Nav from './Nav.jsx'
import Footer from './Footer.jsx'

const MainLayout = () => {
  return (
    <>
        <Header>
            <Nav/>
        </Header>

        <main>
            <Outlet/>
        </main>

        <Footer/>
    </>
  )
}

export default MainLayout
