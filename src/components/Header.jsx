import React, { useEffect } from "react";
import feather from "feather-icons";
import Navbar from "./Navbar";
import Home from "./Home";

function Header()
{
    useEffect(() => {
        feather.replace();
      }, []);

    return(
                <header classNameName="pb-md-4 pb-0">
                    <div className="header-top">
                        <div className="container-fluid-lg">
                            <div className="row">
                                <div className="col-xxl-3 d-xxl-block d-none">
                                    <div className="top-left-header">
                                        <i className="iconly-Location icli text-white"></i>
                                        <span className="text-white">1418 Riverwood Drive, CA 96052, US</span>
                                    </div>  
                                </div>

                                <div className="col-xxl-6 col-lg-9 d-lg-block d-none">
                                    <div className="header-offer">
                                        <div className="notification-slider">
                                            <div>
                                                <div className="timer-notification">
                                                    <h6><strong className="me-1">Welcome to AswikaMart!</strong>Wrap new offers/gift
                                                        every single day on Weekends.<strong className="ms-1">New Coupon Code: Fast024
                                                        </strong>

                                                    </h6>
                                                </div>
                                            </div>

                                            <div>
                                                <div className="timer-notification">
                                                    <h6>Something you love is now on sale!
                                                        <a href="shop-left-sidebar.html" className="text-white">Buy Now
                                                            !</a>
                                                    </h6>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-lg-3">
                                    <ul className="about-list right-nav-about">
                                        <li className="right-nav-list">
                                            <div className="dropdown theme-form-select">
                                                <button className="btn dropdown-toggle" type="button" id="select-language"
                                                    data-bs-toggle="dropdown">
                                                    <img src="../assets/images/country/united-states.png"
                                                        className="img-fluid blur-up lazyload" alt=""/>
                                                    <span>English</span>
                                                </button>
                                                <ul className="dropdown-menu dropdown-menu-end">
                                                    <li>
                                                        <a className="dropdown-item" href="javascript:void(0)" id="english">
                                                            <img src="/assets/images/country/united-kingdom.png"
                                                                className="img-fluid blur-up lazyload" alt=""/>
                                                            <span>English</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="javascript:void(0)" id="france">
                                                            <img src="../assets/images/country/germany.png"
                                                                className="img-fluid blur-up lazyload" alt=""/>
                                                            <span>Germany</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="javascript:void(0)" id="chinese">
                                                            <img src="../assets/images/country/turkish.png"
                                                                className="img-fluid blur-up lazyload" alt=""/>
                                                            <span>Turki</span>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </li>
                                        <li className="right-nav-list">
                                            <div className="dropdown theme-form-select">
                                                <button className="btn dropdown-toggle" type="button" id="select-dollar"
                                                    data-bs-toggle="dropdown">
                                                    <span>USD</span>
                                                </button>
                                                <ul className="dropdown-menu dropdown-menu-end sm-dropdown-menu">
                                                    <li>
                                                        <a className="dropdown-item" id="aud" href="javascript:void(0)">AUD</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" id="eur" href="javascript:void(0)">EUR</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" id="cny" href="javascript:void(0)">CNY</a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="top-nav top-header sticky-header">
                        <div className="container-fluid-lg">
                            <div className="row">
                                <div className="col-12">
                                    <div className="navbar-top">
                                        <button className="navbar-toggler d-xl-none d-inline navbar-menu-button" type="button"
                                            data-bs-toggle="offcanvas" data-bs-target="#primaryMenu">
                                            <span className="navbar-toggler-icon">
                                                <i className="fa-solid fa-bars"></i>
                                            </span>
                                        </button>
                                        <a href="index.html" className="web-logo nav-logo">
                                            <img src="../assets/images/logo/1.png" className="img-fluid blur-up lazyload" alt=""/>
                                        </a>

                                        <div className="middle-box">
                                            <div className="location-box">
                                                <button className="btn location-button" data-bs-toggle="modal"
                                                    data-bs-target="#locationModal">
                                                    <span className="location-arrow">
                                                        <i data-feather="map-pin"></i>
                                                    </span>
                                                    <span className="locat-name">Your Location</span>
                                                    <i className="fa-solid fa-angle-down"></i>
                                                </button>
                                            </div>

                                            <div className="search-box">
                                                <div className="input-group">
                                                    <input type="search" className="form-control" placeholder="I'm searching for..."/>
                                                    <button className="btn" type="button" id="button-addon2">
                                                        <i data-feather="search"></i>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="rightside-box">
                                            <div className="search-full">
                                                <div className="input-group">
                                                    <span className="input-group-text">
                                                        <i data-feather="search" className="font-light"></i>
                                                    </span>
                                                    <input type="text" className="form-control search-type" placeholder="Search here.."/>
                                                    <span className="input-group-text close-search">
                                                        <i data-feather="x" className="font-light"></i>
                                                    </span>
                                                </div>
                                            </div>
                                            <ul className="right-side-menu">
                                                <li className="right-side">
                                                    <div className="delivery-login-box">
                                                        <div className="delivery-icon">
                                                            <div className="search-box">
                                                                <i data-feather="search"></i>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </li>
                                                <li className="right-side">
                                                    <a href="contact-us.html" className="delivery-login-box">
                                                        <div className="delivery-icon">
                                                            <i data-feather="phone-call"></i>
                                                        </div>
                                                        <div className="delivery-detail">
                                                            <h6>24/7 Delivery</h6>
                                                            <h5>+91 888 104 2340</h5>
                                                        </div>
                                                    </a>
                                                </li>
                                                <li className="right-side">
                                                    <a href="wishlist.html" className="btn p-0 position-relative header-wishlist">
                                                        <i data-feather="heart"></i>
                                                    </a>
                                                </li>
                                                <li className="right-side">
                                                    <div className="onhover-dropdown header-badge">
                                                        <button type="button" className="btn p-0 position-relative header-wishlist">
                                                            <i data-feather="shopping-cart"></i>
                                                            <span className="position-absolute top-0 start-100 translate-middle badge">2
                                                                <span className="visually-hidden">unread messages</span>
                                                            </span>
                                                        </button>

                                                        <div className="onhover-div">
                                                            <ul className="cart-list">
                                                                <li className="product-box-contain">
                                                                    <div className="drop-cart">
                                                                        <a href="product-left-thumbnail.html" className="drop-image">
                                                                            <img src="/assets/images/vegetable/product/1.png"
                                                                                className="blur-up lazyload" alt=""/>
                                                                        </a>

                                                                        <div className="drop-contain">
                                                                            <a href="product-left-thumbnail.html">
                                                                                <h5>Fantasy Crunchy Choco Chip Cookies</h5>
                                                                            </a>
                                                                            <h6><span>1 x</span> $80.58</h6>
                                                                            <button className="close-button close_button">
                                                                                <i className="fa-solid fa-xmark"></i>
                                                                            </button>
                                                                        </div>
                                                                    </div>
                                                                </li>

                                                                <li className="product-box-contain">
                                                                    <div className="drop-cart">
                                                                        <a href="product-left-thumbnail.html" className="drop-image">
                                                                            <img src="/assets/images/vegetable/product/2.png"
                                                                                className="blur-up lazyload" alt=""/>
                                                                        </a>

                                                                        <div className="drop-contain">
                                                                            <a href="product-left-thumbnail.html">
                                                                                <h5>Peanut Butter Bite Premium Butter Cookies 600 g
                                                                                </h5>
                                                                            </a>
                                                                            <h6><span>1 x</span> $25.68</h6>
                                                                            <button className="close-button close_button">
                                                                                <i className="fa-solid fa-xmark"></i>
                                                                            </button>
                                                                        </div>
                                                                    </div>
                                                                </li>
                                                            </ul>

                                                            <div className="price-box">
                                                                <h5>Total :</h5>
                                                                <h4 className="theme-color fw-bold">$106.58</h4>
                                                            </div>

                                                            <div className="button-group">
                                                                <a href="cart.html" className="btn btn-sm cart-button">View Cart</a>
                                                                <a href="checkout.html" className="btn btn-sm cart-button theme-bg-color
                                                                text-white">Checkout</a>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </li>
                                                <li className="right-side onhover-dropdown">
                                                    <div className="delivery-login-box">
                                                        <div className="delivery-icon">
                                                            <i data-feather="user"></i>
                                                        </div>
                                                        <div className="delivery-detail">
                                                            <h6>Hello,</h6>
                                                            <h5>My Account</h5>
                                                        </div>
                                                    </div>

                                                    <div className="onhover-div onhover-div-login">
                                                        <ul className="user-box-name">
                                                            <li className="product-box-contain">
                                                                <i></i>
                                                                <a href="login.html">Log In</a>
                                                            </li>

                                                            <li className="product-box-contain">
                                                                <a href="sign-up.html">Register</a>
                                                            </li>

                                                            <li className="product-box-contain">
                                                                <a href="forgot.html">Forgot Password</a>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <Navbar/>
                    {/* <Home/> */}
        </header>
        
           
    )
}

export default Header