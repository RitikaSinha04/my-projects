import React from 'react'
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import Home from './Home'
import Shop from './Shop';
import SingleProduct from './SingleProduct';
import Cart from './Cart';
import Checkout from './Checkout';
import Contact from './Contact';
import AdminHome from './Admin/AdminHome';
import AdminMaincategory from './Admin/Maincategory/AdminMaincategory';
import AdminAddMaincategory from './Admin/Maincategory/AdminAddMaincategory.jsx';
import AdminUpdateMaincategory from './Admin/Maincategory/AdminUpdateMaincategory';

import AdminSubcategory from './Admin/Subcategory/AdminSubcategory';
import AdminAddSubcategory from './Admin/Subcategory/AdminAddSubcategory';
import AdminUpdateSubcategory from './Admin/Subcategory/AdminUpdateSubcategory';

import AdminProduct from './Admin/Product/AdminProduct';
import AdminAddProduct from './Admin/Product/AdminAddProduct';
import AdminUpdateProduct  from './Admin/Product/AdminUpdateProduct';

import AdminBrand from './Admin/Brand/AdminBrand';
import AdminAddBrand from './Admin/Brand/AdminAddBrand.jsx';
import AdminUpdateBrand from './Admin/Brand/AdminUpdateBrand';
import Login from './Login';
import SignUp from './SignUp';
import Profile from './Profile';
import UpdateUserProfile from './UpdateUserProfile';
export default function App() {
  return (
    <div>  
        <BrowserRouter>
        <Navbar/>
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/shop/:mc/:sc/:br' element={<Shop />} />
             <Route path='/Single-Product/:id' element={<SingleProduct/>}/>
             <Route path='/cart' element={<Cart/>}/>
             <Route path='/checkout' element={<Checkout/>}/>
             <Route path='/contact' element={<Contact/>}/>
             <Route path='/login' element={<Login/>}/>
             <Route path='/singup' element={<SignUp/>}/>
             <Route path='/profile' element={<Profile/>}/>
             <Route path='/update-profile' element={<UpdateUserProfile/>}/>

             <Route path='/Admin' element={<AdminHome/>}/>
             <Route path='/Admin-maincategory' element={<AdminMaincategory/>}/>
             <Route path='/Admin-Add-maincategory' element={<AdminAddMaincategory/>}/>
             <Route path='/Admin-update-maincategory/:id'element={<AdminUpdateMaincategory/>}/>

             <Route path='/Admin-subcategory' element={<AdminSubcategory/>}/>
             <Route path='/Admin-Add-subcategory' element={<AdminAddSubcategory/>}/>
             <Route path='/Admin-update-subcategory/:id' element={<AdminUpdateSubcategory/>}/>

             <Route path='/Admin-product' element={<AdminProduct/>}/>
             <Route path='/Admin-Add-product' element={<AdminAddProduct/>}/>
             <Route path='/Admin-update-product/:id' element={<AdminUpdateProduct/>}/>

             <Route path='/Admin-brand' element={<AdminBrand/>}/>
             <Route path='/Admin-Add-brand' element={<AdminAddBrand/>}/>
             <Route path='/Admin-update-brand/:id' element={<AdminUpdateBrand/>}/>
        </Routes>
        <Footer/>
        </BrowserRouter>
    </div>
  )
}
