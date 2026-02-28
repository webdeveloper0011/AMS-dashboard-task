import React, { useState }  from 'react'
import Header from './shared/Header'
import SidePannel from './shared/SidePannel'
import MainPannel from './shared/MainPannel'

const Layout = () => {
  const [isSidebarVisible, setIsSidebarVisible] = useState(false)

  const toggleSidebar = () => setIsSidebarVisible(v => !v)
  const closeSidebar = () => setIsSidebarVisible(false)
  return (
  <>
     <div className="wrapper">
       <Header isSidebarVisible={isSidebarVisible} toggleSidebar={toggleSidebar}></Header>
        <div className="main-content">
            <SidePannel isSidebarVisible={isSidebarVisible}/>
            <MainPannel isSidebarVisible={isSidebarVisible}/>
        </div>
     </div>
  </>
  )
}

export default Layout
