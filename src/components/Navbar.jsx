import React from "react";

function Navbar()
{
    return(
        <div className="container-fluid-lg">
            <div className="row">
                <div className="col-12">
                    <div className="header-nav">
                        <div className="header-nav-left">
                            <button className="dropdown-category">
                                <i data-feather="align-left"></i>
                                <span>All Categories</span>
                            </button>

                            <div className="category-dropdown">
                                <div className="category-title">
                                    <h5>Categories</h5>
                                    <button type="button" className="btn p-0 close-button text-content">
                                        <i className="fa-solid fa-xmark"></i>
                                    </button>
                                </div>

                                <ul className="category-list">
                                    <li className="onhover-category-list">
                                        <a href="javascript:void(0)" className="category-name">
                                            <img src="../assets/svg/1/vegetable.svg" alt=""/>
                                            <h6>Vegetables & Fruit</h6>
                                            <i className="fa-solid fa-angle-right"></i>
                                        </a>

                                        <div className="onhover-category-box">
                                            <div className="list-1">
                                                <div className="category-title-box">
                                                    <h5>Organic Vegetables</h5>
                                                </div>
                                                <ul>
                                                    <li>
                                                        <a href="javascript:void(0)">Potato & Tomato</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Cucumber & Capsicum</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Leafy Vegetables</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Root Vegetables</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Beans & Okra</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Cabbage & Cauliflower</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Gourd & Drumstick</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Specialty</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div className="list-2">
                                                <div className="category-title-box">
                                                    <h5>Fresh Fruit</h5>
                                                </div>
                                                <ul>
                                                    <li>
                                                        <a href="javascript:void(0)">Banana & Papaya</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Kiwi, Citrus Fruit</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Apples & Pomegranate</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Seasonal Fruits</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Mangoes</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Fruit Baskets</a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </li>

                                    <li className="onhover-category-list">
                                        <a href="javascript:void(0)" className="category-name">
                                            <img src="../assets/svg/1/cup.svg" alt=""/>
                                            <h6>Beverages</h6>
                                            <i className="fa-solid fa-angle-right"></i>
                                        </a>

                                        <div className="onhover-category-box w-100">
                                            <div className="list-1">
                                                <div className="category-title-box">
                                                    <h5>Energy & Soft Drinks</h5>
                                                </div>
                                                <ul>
                                                    <li>
                                                        <a href="javascript:void(0)">Soda & Cocktail Mix</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Soda & Cocktail Mix</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Sports & Energy Drinks</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Non Alcoholic Drinks</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Packaged Water</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Spring Water</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Flavoured Water</a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </li>

                                    <li className="onhover-category-list">
                                        <a href="javascript:void(0)" className="category-name">
                                            <img src="../assets/svg/1/meats.svg" alt=""/>
                                            <h6>Meats & Seafood</h6>
                                            <i className="fa-solid fa-angle-right"></i>
                                        </a>

                                        <div className="onhover-category-box">
                                            <div className="list-1">
                                                <div className="category-title-box">
                                                    <h5>Meat</h5>
                                                </div>
                                                <ul>
                                                    <li>
                                                        <a href="javascript:void(0)">Fresh Meat</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Frozen Meat</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Marinated Meat</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Fresh & Frozen Meat</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div className="list-2">
                                                <div className="category-title-box">
                                                    <h5>Seafood</h5>
                                                </div>
                                                <ul>
                                                    <li>
                                                        <a href="javascript:void(0)">Fresh Water Fish</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Dry Fish</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Frozen Fish & Seafood</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Marine Water Fish</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Canned Seafood</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Prawans & Shrimps</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Other Seafood</a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </li>

                                    <li className="onhover-category-list">
                                        <a href="javascript:void(0)" className="category-name">
                                            <img src="../assets/svg/1/breakfast.svg" alt=""/>
                                            <h6>Breakfast & Dairy</h6>
                                            <i className="fa-solid fa-angle-right"></i>
                                        </a>

                                        <div className="onhover-category-box">
                                            <div className="list-1">
                                                <div className="category-title-box">
                                                    <h5>Breakfast Cereals</h5>
                                                </div>
                                                <ul>
                                                    <li>
                                                        <a href="javascript:void(0)">Oats & Porridge</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Kids Cereal</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Muesli</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Flakes</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Granola & Cereal Bars</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Instant Noodles</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Pasta & Macaroni</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Frozen Non-Veg Snacks</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div className="list-2">
                                                <div className="category-title-box">
                                                    <h5>Dairy</h5>
                                                </div>
                                                <ul>
                                                    <li>
                                                        <a href="javascript:void(0)">Milk</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Curd</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Paneer, Tofu & Cream</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Butter & Margarine</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Condensed, Powdered Milk</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Buttermilk & Lassi</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Yogurt & Shrikhand</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Flavoured, Soya Milk</a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </li>

                                    <li className="onhover-category-list">
                                        <a href="javascript:void(0)" className="category-name">
                                            <img src="../assets/svg/1/frozen.svg" alt=""/>
                                            <h6>Frozen Foods</h6>
                                            <i className="fa-solid fa-angle-right"></i>
                                        </a>

                                        <div className="onhover-category-box w-100">
                                            <div className="list-1">
                                                <div className="category-title-box">
                                                    <h5>Noodle, Pasta</h5>
                                                </div>
                                                <ul>
                                                    <li>
                                                        <a href="javascript:void(0)">Instant Noodles</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Hakka Noodles</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Cup Noodles</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Vermicelli</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Instant Pasta</a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </li>

                                    <li className="onhover-category-list">
                                        <a href="javascript:void(0)" className="category-name">
                                            <img src="../assets/svg/1/biscuit.svg" alt=""/>
                                            <h6>Biscuits & Snacks</h6>
                                            <i className="fa-solid fa-angle-right"></i>
                                        </a>

                                        <div className="onhover-category-box">
                                            <div className="list-1">
                                                <div className="category-title-box">
                                                    <h5>Biscuits & Cookies</h5>
                                                </div>
                                                <ul>
                                                    <li>
                                                        <a href="javascript:void(0)">Salted Biscuits</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Marie, Health, Digestive</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Cream Biscuits & Wafers</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Glucose & Milk Biscuits</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Cookies</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div className="list-2">
                                                <div className="category-title-box">
                                                    <h5>Bakery Snacks</h5>
                                                </div>
                                                <ul>
                                                    <li>
                                                        <a href="javascript:void(0)">Bread Sticks & Lavash</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Cheese & Garlic Bread</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Puffs, Patties, Sandwiches</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Breadcrumbs & Croutons</a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </li>

                                    <li className="onhover-category-list">
                                        <a href="javascript:void(0)" className="category-name">
                                            <img src="../assets/svg/1/grocery.svg" alt=""/>
                                            <h6>Grocery & Staples</h6>
                                            <i className="fa-solid fa-angle-right"></i>
                                        </a>

                                        <div className="onhover-category-box">
                                            <div className="list-1">
                                                <div className="category-title-box">
                                                    <h5>Grocery</h5>
                                                </div>
                                                <ul>
                                                    <li>
                                                        <a href="javascript:void(0)">Lemon, Ginger & Garlic</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Indian & Exotic Herbs</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Organic Vegetables</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Organic Fruits</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div className="list-2">
                                                <div className="category-title-box">
                                                    <h5>Organic Staples</h5>
                                                </div>
                                                <ul>
                                                    <li>
                                                        <a href="javascript:void(0)">Organic Dry Fruits</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Organic Dals & Pulses</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Organic Millet & Flours</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Organic Sugar, Jaggery</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Organic Masalas & Spices</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Organic Rice, Other Rice</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Organic Flours</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0)">Organic Edible Oil, Ghee</a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="header-nav-middle">
                            <div className="main-nav navbar navbar-expand-xl navbar-light navbar-sticky">
                                <div className="offcanvas offcanvas-collapse order-xl-2" id="primaryMenu">
                                    <div className="offcanvas-header navbar-shadow">
                                        <h5>Menu</h5>
                                        <button className="btn-close lead" type="button"
                                            data-bs-dismiss="offcanvas"></button>
                                    </div>
                                    <div className="offcanvas-body">
                                        <ul className="navbar-nav">
                                            <li className="nav-item dropdown">
                                                <a className="nav-link dropdown-toggle" href="javascript:void(0)"
                                                    data-bs-toggle="dropdown">Home</a>

                                                <ul className="dropdown-menu">
                                                    <li>
                                                        <a className="dropdown-item" href="index.html">Kartshop</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="index-2.html">Sweetshop</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="index-3.html">Organic</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="index-4.html">Supershop</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="index-5.html">classNameic shop</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="index-6.html">Furniture</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="index-7.html">Search Oriented</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="index-8.html">Category Focus</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="index-9.html">Fashion</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="index-10.html">Book</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="index-11.html">Digital</a>
                                                    </li>
                                                </ul>
                                            </li>

                                            <li className="nav-item dropdown">
                                                <a className="nav-link dropdown-toggle" href="javascript:void(0)"
                                                    data-bs-toggle="dropdown">Shop</a>

                                                <ul className="dropdown-menu">
                                                    <li>
                                                        <a className="dropdown-item" href="shop-category-slider.html">Shop
                                                            Category Slider</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="shop-category.html">Shop
                                                            Category Sidebar</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="shop-banner.html">Shop Banner</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="shop-left-sidebar.html">Shop Left
                                                            Sidebar</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="shop-list.html">Shop List</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="shop-right-sidebar.html">Shop
                                                            Right Sidebar</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="shop-top-filter.html">Shop Top
                                                            Filter</a>
                                                    </li>
                                                </ul>
                                            </li>

                                            <li className="nav-item dropdown">
                                                <a className="nav-link dropdown-toggle" href="javascript:void(0)"
                                                    data-bs-toggle="dropdown">Product</a>

                                                <div className="dropdown-menu dropdown-menu-3 dropdown-menu-2">
                                                    <div className="row">
                                                        <div className="col-xl-3">
                                                            <div className="dropdown-column m-0">
                                                                <h5 className="dropdown-header">
                                                                    Product Pages </h5>
                                                                <a className="dropdown-item"
                                                                    href="product-left-thumbnail.html">Product
                                                                    Thumbnail</a>
                                                                <a className="dropdown-item"
                                                                    href="product-4-image.html">Product Images</a>
                                                                <a className="dropdown-item"
                                                                    href="product-slider.html">Product Slider</a>
                                                                <a className="dropdown-item"
                                                                    href="product-sticky.html">Product Sticky</a>
                                                                <a className="dropdown-item"
                                                                    href="product-accordion.html">Product Accordion</a>
                                                                <a className="dropdown-item"
                                                                    href="product-circle.html">Product Tab</a>
                                                                <a className="dropdown-item"
                                                                    href="product-digital.html">Product Digital</a>

                                                                <h5 className="custom-mt dropdown-header">Product Features
                                                                </h5>
                                                                <a className="dropdown-item"
                                                                    href="product-circle.html">Bundle (Cross Sale)</a>
                                                                <a className="dropdown-item"
                                                                    href="product-left-thumbnail.html">Hot Stock
                                                                    Progress <label className="menu-label">New</label>
                                                                </a>
                                                                <a className="dropdown-item"
                                                                    href="product-sold-out.html">SOLD OUT</a>
                                                                <a className="dropdown-item" href="product-circle.html">
                                                                    Sale Countdown</a>
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-3">
                                                            <div className="dropdown-column m-0">
                                                                <h5 className="dropdown-header">
                                                                    Product Variants Style </h5>
                                                                <a className="dropdown-item"
                                                                    href="product-rectangle.html">Variant Rectangle</a>
                                                                <a className="dropdown-item"
                                                                    href="product-circle.html">Variant Circle <label
                                                                        className="menu-label">New</label></a>
                                                                <a className="dropdown-item"
                                                                    href="product-color-image.html">Variant Image
                                                                    Swatch</a>
                                                                <a className="dropdown-item"
                                                                    href="product-color.html">Variant Color</a>
                                                                <a className="dropdown-item"
                                                                    href="product-radio.html">Variant Radio Button</a>
                                                                <a className="dropdown-item"
                                                                    href="product-dropdown.html">Variant Dropdown</a>
                                                                <h5 className="custom-mt dropdown-header">Product Features
                                                                </h5>
                                                                <a className="dropdown-item"
                                                                    href="product-left-thumbnail.html">Sticky
                                                                    Checkout</a>
                                                                <a className="dropdown-item"
                                                                    href="product-dynamic.html">Dynamic Checkout</a>
                                                                <a className="dropdown-item"
                                                                    href="product-sticky.html">Secure Checkout</a>
                                                                <a className="dropdown-item"
                                                                    href="product-bundle.html">Active Product view</a>
                                                                <a className="dropdown-item" href="product-bundle.html">
                                                                    Active
                                                                    Last Orders
                                                                </a>
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-3">
                                                            <div className="dropdown-column m-0">
                                                                <h5 className="dropdown-header">
                                                                    Product Features </h5>
                                                                <a className="dropdown-item"
                                                                    href="product-image.html">Product Simple</a>
                                                                <a className="dropdown-item" href="product-rectangle.html">
                                                                    Product classNameified <label
                                                                        className="menu-label">New</label>
                                                                </a>
                                                                <a className="dropdown-item"
                                                                    href="product-size-chart.html">Size Chart <label
                                                                        className="menu-label">New</label></a>
                                                                <a className="dropdown-item"
                                                                    href="product-size-chart.html">Delivery &
                                                                    Return</a>
                                                                <a className="dropdown-item"
                                                                    href="product-size-chart.html">Product Review</a>
                                                                <a className="dropdown-item" href="product-expert.html">Ask
                                                                    an Expert</a>
                                                                <h5 className="custom-mt dropdown-header">Product Features
                                                                </h5>
                                                                <a className="dropdown-item"
                                                                    href="product-bottom-thumbnail.html">Product
                                                                    Tags</a>
                                                                <a className="dropdown-item" href="product-image.html">Store
                                                                    Information</a>
                                                                <a className="dropdown-item"
                                                                    href="product-image.html">Social Share <label
                                                                        className="menu-label warning-label">Hot</label>
                                                                </a>
                                                                <a className="dropdown-item"
                                                                    href="product-left-thumbnail.html">Related Products
                                                                    <label className="menu-label warning-label">Hot</label>
                                                                </a>
                                                                <a className="dropdown-item"
                                                                    href="product-right-thumbnail.html">Wishlist &
                                                                    Compare</a>
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-3 d-xl-block d-none">
                                                            <div className="dropdown-column m-0">
                                                                <div className="menu-img-banner">
                                                                    <a className="text-title" href="product-circle.html">
                                                                        <img src="../assets/images/mega-menu.png"
                                                                            alt="banner"/>
                                                                    </a>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </li>

                                            <li className="nav-item dropdown dropdown-mega">
                                                <a className="nav-link dropdown-toggle ps-xl-2 ps-0"
                                                    href="javascript:void(0)" data-bs-toggle="dropdown">Mega Menu</a>

                                                <div className="dropdown-menu dropdown-menu-2">
                                                    <div className="row">
                                                        <div className="dropdown-column col-xl-3">
                                                            <h5 className="dropdown-header">Daily Vegetables</h5>
                                                            <a className="dropdown-item" href="shop-left-sidebar.html">Beans
                                                                &
                                                                Brinjals</a>

                                                            <a className="dropdown-item"
                                                                href="shop-left-sidebar.html">Broccoli
                                                                & Cauliflower</a>

                                                            <a href="shop-left-sidebar.html"
                                                                className="dropdown-item">Chilies,
                                                                Garlic</a>

                                                            <a className="dropdown-item"
                                                                href="shop-left-sidebar.html">Vegetables & Salads</a>

                                                            <a className="dropdown-item"
                                                                href="shop-left-sidebar.html">Gourd,
                                                                Cucumber</a>

                                                            <a className="dropdown-item" href="shop-left-sidebar.html">Herbs
                                                                &
                                                                Sprouts</a>

                                                            <a href="demo-personal-portfolio.html"
                                                                className="dropdown-item">Lettuce
                                                                & Leafy</a>
                                                        </div>

                                                        <div className="dropdown-column col-xl-3">
                                                            <h5 className="dropdown-header">Baby Tender</h5>
                                                            <a className="dropdown-item" href="shop-left-sidebar.html">Beans
                                                                &
                                                                Brinjals</a>

                                                            <a className="dropdown-item"
                                                                href="shop-left-sidebar.html">Broccoli
                                                                & Cauliflower</a>

                                                            <a className="dropdown-item"
                                                                href="shop-left-sidebar.html">Chilies,
                                                                Garlic</a>

                                                            <a className="dropdown-item"
                                                                href="shop-left-sidebar.html">Vegetables & Salads</a>

                                                            <a className="dropdown-item"
                                                                href="shop-left-sidebar.html">Gourd,
                                                                Cucumber</a>

                                                            <a className="dropdown-item"
                                                                href="shop-left-sidebar.html">Potatoes
                                                                & Tomatoes</a>

                                                            <a href="shop-left-sidebar.html" className="dropdown-item">Peas
                                                                &
                                                                Corn</a>
                                                        </div>

                                                        <div className="dropdown-column col-xl-3">
                                                            <h5 className="dropdown-header">Exotic Vegetables</h5>
                                                            <a className="dropdown-item"
                                                                href="shop-left-sidebar.html">Asparagus
                                                                & Artichokes</a>

                                                            <a className="dropdown-item"
                                                                href="shop-left-sidebar.html">Avocados
                                                                & Peppers</a>

                                                            <a className="dropdown-item"
                                                                href="shop-left-sidebar.html">Broccoli
                                                                & Zucchini</a>

                                                            <a className="dropdown-item"
                                                                href="shop-left-sidebar.html">Celery,
                                                                Fennel & Leeks</a>

                                                            <a className="dropdown-item"
                                                                href="shop-left-sidebar.html">Chilies &
                                                                Lime</a>
                                                        </div>

                                                        <div className="dropdown-column dropdown-column-img col-3"></div>
                                                    </div>
                                                </div>
                                            </li>

                                            <li className="nav-item dropdown">
                                                <a className="nav-link dropdown-toggle" href="javascript:void(0)"
                                                    data-bs-toggle="dropdown">Blog</a>
                                                <ul className="dropdown-menu">
                                                    <li>
                                                        <a className="dropdown-item" href="blog-detail.html">Blog Detail</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="blog-grid.html">Blog Grid</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="blog-list.html">Blog List</a>
                                                    </li>
                                                </ul>
                                            </li>

                                            <li className="nav-item dropdown new-nav-item">
                                                <a className="nav-link dropdown-toggle" href="javascript:void(0)"
                                                    data-bs-toggle="dropdown">Pages <label
                                                        className="new-dropdown">New</label></a>
                                                <ul className="dropdown-menu">
                                                    <li className="sub-dropdown-hover">
                                                        <a className="dropdown-item" href="javascript:void(0)">Email
                                                            Template <span className="new-text"><i
                                                                    className="fa-solid fa-bolt-lightning"></i></span></a>
                                                        <ul className="sub-menu">
                                                            <li>
                                                                <a
                                                                    href="../email-templete/abandonment-email.html">Abandonment</a>
                                                            </li>
                                                            <li>
                                                                <a href="../email-templete/offer-template.html">Offer
                                                                    Template</a>
                                                            </li>
                                                            <li>
                                                                <a href="../email-templete/order-success.html">Order
                                                                    Success</a>
                                                            </li>
                                                            <li>
                                                                <a href="../email-templete/reset-password.html">Reset
                                                                    Password</a>
                                                            </li>
                                                            <li>
                                                                <a href="../email-templete/welcome.html">Welcome
                                                                    template</a>
                                                            </li>
                                                        </ul>
                                                    </li>
                                                    <li className="sub-dropdown-hover">
                                                        <a className="dropdown-item" href="javascript:void(0)">Invoice
                                                            Template <span className="new-text"><i
                                                                    className="fa-solid fa-bolt-lightning"></i></span></a>
                                                        <ul className="sub-menu">
                                                            <li>
                                                                <a href="../invoice/invoice-1.html">Invoice 1</a>
                                                            </li>

                                                            <li>
                                                                <a href="../invoice/invoice-2.html">Invoice 2</a>
                                                            </li>

                                                            <li>
                                                                <a href="../invoice/invoice-3.html">Invoice 3</a>
                                                            </li>
                                                        </ul>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="404.html">404</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="about-us.html">About Us</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="cart.html">Cart</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="contact-us.html">Contact</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="checkout.html">Checkout</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="coming-soon.html">Coming Soon</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="compare.html">Compare</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="faq.html">Faq</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="order-success.html">Order
                                                            Success</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="order-tracking.html">Order
                                                            Tracking</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="otp.html">OTP</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="search.html">Search</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="user-dashboard.html">User
                                                            Dashboard</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="wishlist.html">Wishlist</a>
                                                    </li>
                                                </ul>
                                            </li>

                                            <li className="nav-item dropdown">
                                                <a className="nav-link dropdown-toggle" href="javascript:void(0)"
                                                    data-bs-toggle="dropdown">Seller</a>
                                                <ul className="dropdown-menu">
                                                    <li>
                                                        <a className="dropdown-item" href="seller-become.html">Become a
                                                            Seller</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="seller-dashboard.html">Seller
                                                            Dashboard</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="seller-detail.html">Seller
                                                            Detail</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="seller-detail-2.html">Seller
                                                            Detail 2</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="seller-grid.html">Seller Grid</a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item" href="seller-grid-2.html">Seller Grid
                                                            2</a>
                                                    </li>
                                                </ul>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="header-nav-right">
                            <button className="btn deal-button" data-bs-toggle="modal" data-bs-target="#deal-box">
                                <i data-feather="zap"></i>
                                <span>Deal Today</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
                   
    )
}

export default Navbar