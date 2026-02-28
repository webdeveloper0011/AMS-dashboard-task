import React from 'react'

const SidePannel = ({ isSidebarVisible }) => {
  return (
    <>
      <div className={"sidePanel" + (isSidebarVisible ? '' : ' hide')}>
        <div className="leftPanel">
          <div className="main-logo-area">
            <a href="">
              <img src="images/ams-logo.svg" alt="" />
            </a>
          </div>
          <div className="dashLeftNavSection">
            <nav className="mean-nav">
              <ul className="dashboardLeftNav">
                <li className="menu-item "><a href="#" className='active'>Dashboard</a></li>
                <li className="menu-item "><a href="#">Schedule</a></li>
                <li className="menu-item "><a href="#">Sessions</a></li>
                <li className="menu-item "><a href="#">My Zone</a></li>
                <li className="menu-item "><a href="#">Diet Plan</a></li>
                <li className="menu-item "><a href="#">Reports File</a></li>
                <li className="menu-item "><a href="#">Email Notification</a></li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </>
  )
}

export default SidePannel
