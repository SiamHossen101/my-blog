
import './App.css'
import Footer from './assets/components/Shared/Footer'
import Header from './assets/components/Shared/Header/Header'

import TopHeader from './assets/components/Shared/Header/TopHeader'
import Home from './assets/Page/Home/Home'


function App() {
  
  return (
    <>
    <TopHeader></TopHeader>
      <Header></Header>
      <div className='bg-[#F5F5FA]'>
        <Home></Home>
      <Footer></Footer>
      </div>
    </>
  )
}

export default App
