import React from 'react'
import { NavLink } from 'react-router-dom'

const Header = ({ isSidebarVisible, toggleSidebar }) => {
  return (
   <>
    <header>
            <div className={"mngmntHeader" + (isSidebarVisible ? ' side-menu-show' : '')}>
                <div className="main-logo-sec">
                    {/* <!-- Menu - Button Start  --> */}
                    <div className="togglemenuSection">
                        <button
                          type="button"
                          className="btn btn-sm togglebtn"
                          id="topnav-hamburger-icon"
                          onClick={toggleSidebar}
                        >
                            <span className={"hamburger-icon" + (isSidebarVisible ? ' hide' : '')}>
                                <span></span>
                                <span></span>
                                <span></span>
                            </span>
                        </button>
                    </div>
                    {/* <!-- Menu - Button End  --> */}
                    <div className="header-title">
                        <h4 className="httxt">AMS Forms</h4>
                    </div>
                </div>
                {/* <!-- Account Details Area Start  --> */}
                <div className="account-details">
                    <div className="userInformation">
                        {/* <!--userImg--> */}
                        <div className="userImgWrap">
                                <a href="#" className="userImg">
                                    <img alt="Admin" title="admin" className='usr-img' />
                                </a>
                        </div>
                        {/* <!--userImg--> */}
                        {/* <!--userDetail--> */}
                        <div className="userDetail" id="usr-action-btn">
                            <div className="userName"> 
                                <div>
                                    <p id="headerUserName">Anshu Sharma</p>
                                    <p className="usr-sub-title">ATHLETICS</p>
                                </div>
                                <i className="fas fa-chevron-down"></i>
                            </div>
                        </div>
                        {/* <!--userDetail--> */}
                    </div>
                    <div className="userInfo">
                        <a href="#" className="hdr-btn bell">
                            <i className="fa-regular fa-bell ringing"></i>
                            <span className="count">5</span>
                        </a>
                    </div>
                    <div className="cal-schdule-sec">
                        <a href="" className='hdr-btn calender-btn'>
                            <img src="images/icon-calender.svg" alt="" />
                        </a>
                    </div>
                </div>
                {/* Account Details Area End  */}
            </div>
         </header>
   </>
  )
}

export default Header
