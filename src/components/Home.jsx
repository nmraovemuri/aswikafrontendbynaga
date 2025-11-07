import React from 'react'
import Header from './Header'
import Footer from './Footer'
import 'bootstrap/dist/css/bootstrap.min.css';

function Home() {
  return (
    
    <div>
     <Header/>
    <div className="mobile-menu d-md-none d-block mobile-cart">
        <ul>
            <li className="active">
                <a href="index.html">
                    <i className="iconly-Home icli"></i>
                    <span>Home</span>
                </a>
            </li>

            <li className="mobile-category">
                <a href="javascript:void(0)">
                    <i className="iconly-Category icli js-link"></i>
                    <span>Category</span>
                </a>
            </li>

            <li>
                <a href="search.html" className="search-box">
                    <i className="iconly-Search icli"></i>
                    <span>Search</span>
                </a>
            </li>

            <li>
                <a href="wishlist.html" className="notifi-wishlist">
                    <i className="iconly-Heart icli"></i>
                    <span>My Wish</span>
                </a>
            </li>

            <li>
                <a href="cart.html">
                    <i className="iconly-Bag-2 icli fly-cate"></i>
                    <span>Cart</span>
                </a>
            </li>
        </ul>
    </div>
    
    <section className="home-section pt-2">
        <div className="container-fluid-lg">
            <div className="row g-4">
                <div className="col-xl-9 col-lg-8">
                    <div className="home-contain h-100">
                        <img src="../assets/images/veg-2/banner/1.jpg" className="bg-img blur-up lazyload" alt=""/>
                        <div className="home-detail p-center-left w-75 position-relative mend-auto">
                            <div>
                                <h6>Exclusive offer <span>30% Off</span></h6>
                                <h1 className="w-75 text-uppercase poster-1">Stay home & delivered your <span
                                        className="daily">Daily Needs</span></h1>
                                <p className="w-58 d-none d-sm-block">Many organizations have issued official
                                    statements encouraging people to reduce their intake of sugary drinks.</p>
                                <button onclick="location.href = 'shop-left-sidebar.html';"
                                    className="btn btn-animation mt-xxl-4 mt-2 home-button mend-auto">Shop Now <i
                                        className="fa-solid fa-right-long ms-2 icon"></i></button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-xl-3 col-lg-4 d-lg-inline-block d-none ratio_156">
                    <div className="home-contain h-100">
                        <img src="../assets/images/veg-2/banner/2.jpg" className="bg-img blur-up lazyload" alt=""/>
                        <div className="home-detail p-top-left home-p-sm w-75">
                            <div>
                                <h2 className="mt-0 text-danger">45% <span className="discount text-title">OFF</span>
                                </h2>
                                <h3 className="theme-color">Real Refreshment</h3>
                                <h5 className="text-content">Only this week, Don't miss..</h5>
                                <a href="shop-left-sidebar.html" className="shop-button">Shop Now <i
                                        className="fa-solid fa-right-long ms-2"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  {/* //Category Section Start  */}
    <section>
        <div className="container-fluid-lg">
            <div className="title">
                <h2>Browse by Categories</h2>
                <span className="title-leaf">
                    <svg className="icon-width">
                        <use href="../assets/svg/leaf.svg#leaf"/>
                    </svg>
                </span>
                <p>Top Categories Of The Week</p>
            </div>
            <div className="row">
                <div className="col-12">
                    <div className="slider-9">
                        <div>
                            <a href="shop-left-sidebar.html" className="category-box wow fadeInUp">
                                <div>
                                    <img src="../assets/svg/1/vegetable.svg" className="blur-up lazyload" alt=""/>
                                    <h5>Vegetables & Fruit</h5>
                                </div>
                            </a>
                        </div>

                        <div>
                            <a href="shop-left-sidebar.html" className="category-box wow fadeInUp" data-wow-delay="0.05s">
                                <div>
                                    <img src="../assets/svg/1/cup.svg" className="blur-up lazyload" alt=""/>
                                    <h5>Beverages</h5>
                                </div>
                            </a>
                        </div>

                        <div>
                            <a href="shop-left-sidebar.html" className="category-box wow fadeInUp" data-wow-delay="0.1s">
                                <div>
                                    <img src="../assets/svg/1/meats.svg" className="blur-up lazyload" alt=""/>
                                    <h5>Meats & Seafood</h5>
                                </div>
                            </a>
                        </div>

                        <div>
                            <a href="shop-left-sidebar.html" className="category-box wow fadeInUp" data-wow-delay="0.15s">
                                <div>
                                    <img src="../assets/svg/1/breakfast.svg" className="blur-up lazyload" alt=""/>
                                    <h5>Breakfast</h5>
                                </div>
                            </a>
                        </div>

                        <div>
                            <a href="shop-left-sidebar.html" className="category-box wow fadeInUp" data-wow-delay="0.2s">
                                <div>
                                    <img src="../assets/svg/1/frozen.svg" className="blur-up lazyload" alt=""/>
                                    <h5>Frozen Foods</h5>
                                </div>
                            </a>
                        </div>

                        <div>
                            <a href="shop-left-sidebar.html" className="category-box wow fadeInUp" data-wow-delay="0.25s">
                                <div>
                                    <img src="../assets/svg/1/milk.svg" className="blur-up lazyload" alt=""/>
                                    <h5>Milk & Dairies</h5>
                                </div>
                            </a>
                        </div>

                        <div>
                            <a href="shop-left-sidebar.html" className="category-box wow fadeInUp" data-wow-delay="0.3s">
                                <div>
                                    <img src="../assets/svg/1/pet.svg" className="blur-up lazyload" alt=""/>
                                    <h5>Pet Food</h5>
                                </div>
                            </a>
                        </div>

                        <div>
                            <a href="shop-left-sidebar.html" className="category-box wow fadeInUp" data-wow-delay="0.35s">
                                <div>
                                    <img src="../assets/svg/1/biscuit.svg" className="blur-up lazyload" alt=""/>
                                    <h5>Biscuits & Snacks</h5>
                                </div>
                            </a>
                        </div>

                        <div>
                            <a href="shop-left-sidebar.html" className="category-box wow fadeInUp" data-wow-delay="0.4s">
                                <div>
                                    <img src="../assets/svg/1/grocery.svg" className="blur-up lazyload" alt=""/>
                                    <h5>Grocery & Staples</h5>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    {/* <!-- Category Section End -->

    <!-- Discount Section Start --> */}
    <section>
        <div className="container-fluid-lg">
            <div className="row">
                <div className="col-12">
                    <div className="banner-contain">
                        <div className="banner-contain hover-effect">
                            <img src="../assets/images/vegetable/banner/15.jpg" className="bg-img blur-up lazyload" alt=""/>
                            <div className="banner-details p-center p-sm-4 p-3 text-white text-center">
                                <div>
                                    <h3 className="lh-base fw-bold text-light">Get $3 Cashback! Min Order of $30</h3>
                                    <h6 className="coupon-code">Use Code : GROCERY1920</h6>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    {/* <!-- Discount Section End -->

    <!-- Product Section Start --> */}
    <section>
        <div className="container-fluid-lg">
            <div className="title">
                <h2>FRUIT & VEGETABLES</h2>
                <span className="title-leaf">
                    <svg className="icon-width">
                        <use href="../assets/svg/leaf.svg#leaf"/>
                    </svg>
                </span>
                <p>A virtual assistant collects the products from your list</p>
            </div>
            <div className="product-border border-row">
                <div className="slider-6_2 no-arrow">
                    <div>
                        <div className="row m-0">
                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/1.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Fresh Brown Coconut</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn" data-wow-delay="0.1s">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/2.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Fresh Organic Broccoli Crown</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="row m-0">
                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/3.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Fresh Cavendish Banana</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn" data-wow-delay="0.1s">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/4.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Fresh Organic Kivi</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="row m-0">
                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/5.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Organic Green Lemon</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn" data-wow-delay="0.1s">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/6.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Organic Orange</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="row m-0">
                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/7.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Green lettuce</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn" data-wow-delay="0.1s">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/8.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Green Papaya</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="row m-0">
                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/9.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Green Capsicum</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn" data-wow-delay="0.1s">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/10.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Organic Fresh Strawberry</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="row m-0">
                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/7.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Green lettuce</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn" data-wow-delay="0.1s">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/8.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Green Papaya</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    {/* <!-- Product Section End -->

    <!-- Offer Section Start --> */}
    <section>
        <div className="container-fluid-lg">
            <div className="row">
                <div className="col-12">
                    <div className="offer-box hover-effect">
                        <img src="../assets/images/veg-2/banner/3.jpg" className="bg-img blur-up lazyload" alt=""/>
                        <div className="offer-contain p-4">
                            <div className="offer-detail">
                                <h2 className="text-dark">Special Offers <span className="text-danger fw-bold">of the
                                        week!</span></h2>
                                <p className="text-content">Special offer on this discount, Hurry Up!</p>
                            </div>
                            <div className="offer-timing">
                                <div className="time" id="clockdiv-1" data-hours="1" data-minutes="2" data-seconds="3">
                                    <ul>
                                        <li>
                                            <div className="counter">
                                                <div className="days">
                                                    <h6></h6>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="counter">
                                                <div className="hours">
                                                    <h6></h6>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="counter">
                                                <div className="minutes">
                                                    <h6></h6>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="counter">
                                                <div className="seconds">
                                                    <h6></h6>
                                                </div>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    {/* <!-- Offer Section End -->

    <!-- Product Section Start --> */}
    <section>
        <div className="container-fluid-lg">
            <div className="title">
                <h2>BREAKFAST & DAIRY</h2>
                <span className="title-leaf">
                    <svg className="icon-width">
                        <use href="../assets/svg/leaf.svg#leaf"/>
                    </svg>
                </span>
                <p>A virtual assistant collects the products from your list</p>
            </div>
            <div className="product-border border-row">
                <div className="slider-6_2 no-arrow">
                    <div>
                        <div className="row m-0">
                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/11.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Belgian Waffle</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn" data-wow-delay="0.1s">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/12.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Sandwich Cookies</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="row m-0">
                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/13.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Butter Croissant</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn" data-wow-delay="0.1s">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/14.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Frooti Mango Drink</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="row m-0">
                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/15.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Bambino Elbow Macaroni Pasta</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn" data-wow-delay="0.1s">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/16.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Muffets Burger Bun</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="row m-0">
                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/17.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Tuffets Britannia Cheezza</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn" data-wow-delay="0.1s">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/18.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Chicken egg</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="row m-0">
                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/19.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Yogurt</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn" data-wow-delay="0.1s">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/20.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Organic Orange Jam</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="row m-0">
                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/17.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Tuffets Britannia Cheezza</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn" data-wow-delay="0.1s">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/18.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Chicken egg</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="row m-0">
                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/13.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Butter Croissant</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-12 px-0">
                                <div className="product-box wow fadeIn" data-wow-delay="0.1s">
                                    <div className="product-image">
                                        <a href="product-left-thumbnail.html">
                                            <img src="../assets/images/veg-2/product/14.png"
                                                className="img-fluid blur-up lazyload" alt=""/>
                                        </a>
                                        <ul className="product-option justify-content-around">
                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="View">
                                                <a href="javascript:void(0)" data-bs-toggle="modal"
                                                    data-bs-target="#view">
                                                    <i data-feather="eye"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Compare">
                                                <a href="compare.html">
                                                    <i data-feather="refresh-cw"></i>
                                                </a>
                                            </li>

                                            <li data-bs-toggle="tooltip" data-bs-placement="top" title="Wishlist">
                                                <a href="wishlist.html" className="notifi-wishlist">
                                                    <i data-feather="heart"></i>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h6 className="name name-2 h-100">Frooti Mango Drink</h6>
                                        </a>

                                        <div className="product-rating mt-2">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>

                                        <h6 className="sold weight text-content fw-normal">1 KG</h6>

                                        <div className="counter-box">
                                            <h6 className="sold theme-color">$ 80.00</h6>

                                            <div className="addtocart_btn">
                                                <button className="add-button addcart-button btn buy-button text-light">
                                                    <span>Add</span>
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                                <div className="qty-box cart_qty">
                                                    <div className="input-group">
                                                        <button type="button" className="btn qty-left-minus"
                                                            data-type="minus" data-field="">
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                        <input className="form-control input-number qty-input" type="text"
                                                            name="quantity" value="1"/>
                                                        <button type="button" className="btn qty-right-plus"
                                                            data-type="plus" data-field="">
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    {/* <!-- Product Section End -->

    <!-- Product Section Start --> */}
    <section>
        <div className="container-fluid-lg">
            <div className="row">
                <div className="col-12">
                    <div className="slider-4-1 ratio_65 no-arrow product-wrapper">
                        <div>
                            <div className="product-slider wow fadeInUp">
                                <a href="shop-left-sidebar.html" className="product-slider-image">
                                    <img src="../assets/images/veg-2/pro/1.jpg" className="w-100 blur-up lazyload rounded-3"
                                        alt=""/>
                                </a>

                                <div className="product-slider-detail">
                                    <div>
                                        <a href="shop-left-sidebar.html" className="d-block">
                                            <h3 className="text-title">Hot Deals on New Items</h3>
                                        </a>
                                        <h5>Daily Essentials Eggs & Dairy</h5>
                                        <div className="product-rating">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>
                                        <h6>By <span className="theme-color">Nestfood</span></h6>
                                        <button onclick="location.href = 'shop-left-sidebar.html';"
                                            className="btn btn-animation product-button btn-sm">Shop Now <i
                                                className="fa-solid fa-arrow-right icon"></i></button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="product-slider wow fadeInUp" data-wow-delay="0.05s">
                                <a href="shop-left-sidebar.html" className="product-slider-image">
                                    <img src="../assets/images/veg-2/pro/2.jpg" className="w-100 blur-up lazyload rounded-3"
                                        alt=""/>
                                </a>

                                <div className="product-slider-detail">
                                    <div>
                                        <a href="shop-left-sidebar.html" className="d-block">
                                            <h3 className="text-title">Organic Meat Prepared</h3>
                                        </a>
                                        <h5>Delivered to Your Home</h5>
                                        <div className="product-rating">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>
                                        <h6>By <span className="theme-color">Nestfood</span></h6>
                                        <button onclick="location.href = 'shop-left-sidebar.html';"
                                            className="btn btn-animation product-button btn-sm">Shop Now <i
                                                className="fa-solid fa-arrow-right icon"></i></button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="product-slider wow fadeInUp" data-wow-delay="0.1s">
                                <a href="shop-left-sidebar.html" className="product-slider-image">
                                    <img src="../assets/images/veg-2/pro/3.jpg" className="w-100 blur-up lazyload rounded-3"
                                        alt=""/>
                                </a>

                                <div className="product-slider-detail">
                                    <div>
                                        <a href="shop-left-sidebar.html" className="d-block">
                                            <h3 className="text-title">Buy More & Save More</h3>
                                        </a>
                                        <h5>Fresh Vegetables & Fruits</h5>
                                        <div className="product-rating">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>
                                        <h6>By <span className="theme-color">Nestfood</span></h6>
                                        <button onclick="location.href = 'shop-left-sidebar.html';"
                                            className="btn btn-animation product-button btn-sm">Shop Now <i
                                                className="fa-solid fa-arrow-right icon"></i></button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="product-slider wow fadeInUp" data-wow-delay="0.15s">
                                <a href="shop-left-sidebar.html" className="product-slider-image">
                                    <img src="../assets/images/veg-2/pro/4.jpg" className="w-100 blur-up lazyload rounded-3"
                                        alt=""/>
                                </a>

                                <div className="product-slider-detail">
                                    <div>
                                        <a href="shop-left-sidebar.html" className="d-block">
                                            <h3 className="text-title">Fresh Fruits on Go</h3>
                                        </a>
                                        <h5>Fresh Vegetables & Fruits</h5>
                                        <div className="product-rating">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>
                                        <h6>By <span className="theme-color">Nestfood</span></h6>
                                        <button onclick="location.href = 'shop-left-sidebar.html';"
                                            className="btn btn-animation product-button btn-sm">Shop Now <i
                                                className="fa-solid fa-arrow-right icon"></i></button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    {/* <!-- Product Section End -->

    <!-- Top Selling Section Start --> */}
    <section className="top-selling-section">
        <div className="container-fluid-lg">
            <div className="slider-4-1">
                <div>
                    <div className="row">
                        <div className="col-12">
                            <div className="top-selling-box">
                                <div className="top-selling-title">
                                    <h3>Top Selling</h3>
                                </div>

                                <div className="top-selling-contain wow fadeInUp">
                                    <a href="product-left-thumbnail.html" className="top-selling-image">
                                        <img src="../assets/images/veg-2/top-selling/1.jpg"
                                            className="img-fluid blur-up lazyload" alt=""/>
                                    </a>

                                    <div className="top-selling-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h5>Tuffets Whole Wheat Bread</h5>
                                        </a>
                                        <div className="product-rating">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>
                                        <h6>$ 10.00</h6>
                                    </div>
                                </div>

                                <div className="top-selling-contain wow fadeIn" data-wow-delay="0.05s">
                                    <a href="product-left-thumbnail.html" className="top-selling-image">
                                        <img src="../assets/images/veg-2/top-selling/2.jpg"
                                            className="img-fluid blur-up lazyload" alt=""/>
                                    </a>

                                    <div className="top-selling-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h5>Potato</h5>
                                        </a>
                                        <div className="product-rating">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>
                                        <h6>$ 40.00</h6>
                                    </div>
                                </div>

                                <div className="top-selling-contain wow fadeIn" data-wow-delay="0.1s">
                                    <a href="product-left-thumbnail.html" className="top-selling-image">
                                        <img src="../assets/images/veg-2/top-selling/3.jpg"
                                            className="img-fluid blur-up lazyload" alt=""/>
                                    </a>

                                    <div className="top-selling-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h5>Green Chilli</h5>
                                        </a>
                                        <div className="product-rating">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>
                                        <h6>$ 45.00</h6>
                                    </div>
                                </div>

                                <div className="top-selling-contain wow fadeIn" data-wow-delay="0.15s">
                                    <a href="product-left-thumbnail.html" className="top-selling-image">
                                        <img src="../assets/images/veg-2/top-selling/4.jpg"
                                            className="img-fluid blur-up lazyload" alt=""/>
                                    </a>

                                    <div className="top-selling-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h5>Muffets Burger Bun</h5>
                                        </a>
                                        <div className="product-rating">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>
                                        <h6>$ 70.00</h6>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <div className="row">
                        <div className="col-12">
                            <div className="top-selling-box">
                                <div className="top-selling-title">
                                    <h3>Trending Products</h3>
                                </div>

                                <div className="top-selling-contain wow fadeInUp">
                                    <a href="product-left-thumbnail.html" className="top-selling-image">
                                        <img src="../assets/images/veg-2/top-selling/5.jpg"
                                            className="img-fluid blur-up lazyload" alt=""/>
                                    </a>

                                    <div className="top-selling-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h5>Good Life Refined Sunflower Oil</h5>
                                        </a>
                                        <div className="product-rating">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>
                                        <h6>$ 10.00</h6>
                                    </div>
                                </div>

                                <div className="top-selling-contain wow fadeIn" data-wow-delay="0.05s">
                                    <a href="product-left-thumbnail.html" className="top-selling-image">
                                        <img src="../assets/images/veg-2/top-selling/6.jpg"
                                            className="img-fluid blur-up lazyload" alt=""/>
                                    </a>

                                    <div className="top-selling-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h5>Good Life Raw Peanuts</h5>
                                        </a>
                                        <div className="product-rating">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>
                                        <h6>$ 40.00</h6>
                                    </div>
                                </div>

                                <div className="top-selling-contain wow fadeIn" data-wow-delay="0.1s">
                                    <a href="product-left-thumbnail.html" className="top-selling-image">
                                        <img src="../assets/images/veg-2/top-selling/7.jpg"
                                            className="img-fluid blur-up lazyload" alt=""/>
                                    </a>

                                    <div className="top-selling-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h5>Good Life Raw Peanuts</h5>
                                        </a>
                                        <div className="product-rating">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>
                                        <h6>$ 85.00</h6>
                                    </div>
                                </div>

                                <div className="top-selling-contain wow fadeIn" data-wow-delay="0.15s">
                                    <a href="product-left-thumbnail.html" className="top-selling-image">
                                        <img src="../assets/images/veg-2/top-selling/8.jpg"
                                            className="img-fluid blur-up lazyload" alt=""/>
                                    </a>

                                    <div className="top-selling-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h5>Frooti Mango Drink</h5>
                                        </a>
                                        <div className="product-rating">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>
                                        <h6>$ 10.00</h6>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <div className="row">
                        <div className="col-12">
                            <div className="top-selling-box">
                                <div className="top-selling-title">
                                    <h3>Recently added</h3>
                                </div>

                                <div className="top-selling-contain wow fadeInUp">
                                    <a href="product-left-thumbnail.html" className="top-selling-image">
                                        <img src="../assets/images/veg-2/top-selling/9.jpg"
                                            className="img-fluid blur-up lazyload" alt=""/>
                                    </a>

                                    <div className="top-selling-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h5>Tuffets Britannia Cheezza</h5>
                                        </a>
                                        <div className="product-rating">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>
                                        <h6>$ 10.00</h6>
                                    </div>
                                </div>

                                <div className="top-selling-contain wow fadeIn" data-wow-delay="0.05s">
                                    <a href="product-left-thumbnail.html" className="top-selling-image">
                                        <img src="../assets/images/veg-2/top-selling/10.jpg"
                                            className="img-fluid blur-up lazyload" alt=""/>
                                    </a>

                                    <div className="top-selling-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h5>Long Life Toned Milk</h5>
                                        </a>
                                        <div className="product-rating">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>
                                        <h6>$ 40.00</h6>
                                    </div>
                                </div>

                                <div className="top-selling-contain wow fadeIn" data-wow-delay="0.1s">
                                    <a href="product-left-thumbnail.html" className="top-selling-image">
                                        <img src="../assets/images/veg-2/top-selling/11.jpg"
                                            className="img-fluid blur-up lazyload" alt=""/>
                                    </a>

                                    <div className="top-selling-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h5>Organic Tomato</h5>
                                        </a>
                                        <div className="product-rating">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>
                                        <h6>$ 45.00</h6>
                                    </div>
                                </div>

                                <div className="top-selling-contain wow fadeIn" data-wow-delay="0.15s">
                                    <a href="product-left-thumbnail.html" className="top-selling-image">
                                        <img src="../assets/images/veg-2/top-selling/12.jpg"
                                            className="img-fluid blur-up lazyload" alt=""/>
                                    </a>

                                    <div className="top-selling-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h5>Organic Pure Honey</h5>
                                        </a>
                                        <div className="product-rating">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>
                                        <h6>$ 90.00</h6>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <div className="row">
                        <div className="col-12">
                            <div className="top-selling-box">
                                <div className="top-selling-title">
                                    <h3>Top Rated</h3>
                                </div>

                                <div className="top-selling-contain wow fadeInUp">
                                    <a href="product-left-thumbnail.html" className="top-selling-image">
                                        <img src="../assets/images/veg-2/top-selling/13.jpg"
                                            className="img-fluid blur-up lazyload" alt=""/>
                                    </a>

                                    <div className="top-selling-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h5>Good Life Walnut Kernels</h5>
                                        </a>
                                        <div className="product-rating">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>
                                        <h6>$ 10.00</h6>
                                    </div>
                                </div>

                                <div className="top-selling-contain wow fadeIn" data-wow-delay="0.05s">
                                    <a href="product-left-thumbnail.html" className="top-selling-image">
                                        <img src="../assets/images/veg-2/top-selling/14.jpg"
                                            className="img-fluid blur-up lazyload" alt=""/>
                                    </a>

                                    <div className="top-selling-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h5>Cherry Red Premium Imported</h5>
                                        </a>
                                        <div className="product-rating">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>
                                        <h6>$ 40.00</h6>
                                    </div>
                                </div>

                                <div className="top-selling-contain wow fadeIn" data-wow-delay="0.1s">
                                    <a href="product-left-thumbnail.html" className="top-selling-image">
                                        <img src="../assets/images/veg-2/top-selling/15.jpg"
                                            className="img-fluid blur-up lazyload" alt=""/>
                                    </a>

                                    <div className="top-selling-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h5>Meatigo Premium Goat Curry</h5>
                                        </a>
                                        <div className="product-rating">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>
                                        <h6>$ 45.00</h6>
                                    </div>
                                </div>

                                <div className="top-selling-contain wow fadeIn" data-wow-delay="0.15s">
                                    <a href="product-left-thumbnail.html" className="top-selling-image">
                                        <img src="../assets/images/veg-2/top-selling/16.jpg"
                                            className="img-fluid blur-up lazyload" alt=""/>
                                    </a>

                                    <div className="top-selling-detail">
                                        <a href="product-left-thumbnail.html">
                                            <h5>Dates Medjoul Premium Imported</h5>
                                        </a>
                                        <div className="product-rating">
                                            <ul className="rating">
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star" className="fill"></i>
                                                </li>
                                                <li>
                                                    <i data-feather="star"></i>
                                                </li>
                                            </ul>
                                            <span>(34)</span>
                                        </div>
                                        <h6>$ 70.00</h6>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    {/* <!-- Blog Section Start --> */}
    <section>
        <div className="container-fluid-lg">
            <div className="title">
                <h2>Featured Blog</h2>
                <span className="title-leaf">
                    <svg className="icon-width">
                        <use href="../assets/svg/leaf.svg#leaf"/>
                    </svg>
                </span>
                <p>A virtual assistant collects the products from your list</p>
            </div>
            <div className="row">
                <div className="col-12">
                    <div className="slider-5 ratio_87">
                        <div>
                            <div className="blog-box">
                                <div className="blog-box-image">
                                    <a href="blog-detail.html" className="blog-image">
                                        <img src="../assets/images/veg-2/blog/1.jpg" className="bg-img blur-up lazyload"
                                            alt=""/>
                                    </a>
                                </div>

                                <div className="blog-detail">
                                    <h6>Farmart</h6>
                                    <h5>Fresh Meat Saugage</h5>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="blog-box">
                                <div className="blog-box-image">
                                    <a href="blog-detail.html" className="blog-image">
                                        <img src="../assets/images/veg-2/blog/2.jpg" className="bg-img blur-up lazyload"
                                            alt=""/>
                                    </a>
                                </div>

                                <a href="blog-detail.html" className="blog-detail">
                                    <h6>Soda Brand</h6>
                                    <h5>Soda 500ml - 20% OFF</h5>
                                </a>
                            </div>
                        </div>

                        <div>
                            <div className="blog-box">
                                <div className="blog-box-image">
                                    <a href="blog-detail.html" className="blog-image">
                                        <img src="../assets/images/veg-2/blog/3.jpg" className="bg-img blur-up lazyload"
                                            alt=""/>
                                    </a>
                                </div>

                                <a href="blog-detail.html" className="blog-detail">
                                    <h6>Beer Brand</h6>
                                    <h5>Soda 500ml - 20% OFF</h5>
                                </a>
                            </div>
                        </div>

                        <div>
                            <div className="blog-box">
                                <div className="blog-box-image">
                                    <a href="blog-detail.html" className="blog-image">
                                        <img src="../assets/images/veg-2/blog/4.jpg" className="bg-img blur-up lazyload"
                                            alt=""/>
                                    </a>
                                </div>

                                <a href="blog-detail.html" className="blog-detail">
                                    <h6>Beer Brand</h6>
                                    <h5>Fresh Beer -30% OFF</h5>
                                </a>
                            </div>
                        </div>

                        <div>
                            <div className="blog-box">
                                <div className="blog-box-image">
                                    <a href="blog-detail.html" className="blog-image">
                                        <img src="../assets/images/veg-2/blog/5.jpg" className="bg-img blur-up lazyload"
                                            alt=""/>
                                    </a>
                                </div>

                                <a href="blog-detail.html" className="blog-detail">
                                    <h6>Milk Brand</h6>
                                    <h5>Fresh Milk</h5>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    {/* <!-- Blog Section End -->

    <!-- Newsletter Section Start --> */}
    <section className="newsletter-section section-b-space">
        <div className="container-fluid-lg">
            <div className="newsletter-box newsletter-box-2">
                <div className="newsletter-contain py-5">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col-xxl-4 col-lg-5 col-md-7 col-sm-9 offset-xxl-2 offset-md-1">
                                <div className="newsletter-detail">
                                    <h2>Join our newsletter and get...</h2>
                                    <h5>$20 discount for your first order</h5>
                                    <div className="input-box">
                                        <input type="email" className="form-control" id="exampleFormControlInput1"
                                            placeholder="Enter Your Email"/>
                                        <i className="fa-solid fa-envelope arrow"></i>
                                        <button className="sub-btn btn">
                                            <span className="d-sm-block d-none">Subscribe</span>
                                            <i className="fa-solid fa-arrow-right icon"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
     {/* <!-- Newsletter Section End --> */}

    <Footer/>
    
    </div>
  )
}


export default Home
