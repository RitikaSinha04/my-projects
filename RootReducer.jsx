import { combineReducers } from "@reduxjs/toolkit";
import MaincategoryReducer from "./MaincategoryReducer";
import SubcategoryReducer from "./SubcategoryReducer ";
import ProductReducer from './ProductReducer ';
import BrandReducer from './BrandReducer';
import WishlistReducer from "./WishlistReducer";
import NewsLatterReducer from "./NewsLatterReducer";
import CartReducer from "./CartReducer";
import CheckOutReducer from "./CheckOutReducer";
import ContactReducer from "./ContactReducer";
export default  combineReducers({
    MaincategoryStateData:MaincategoryReducer,
    SubcategoryStateData:SubcategoryReducer,
    ProductStateData:ProductReducer,
    BrandStateData:BrandReducer,
    WishlistStateData:WishlistReducer,
    NewsLatterStateData:NewsLatterReducer,
    CartStateData:CartReducer,
    CheckOutStateData:CheckOutReducer,
    ContactStateData:ContactReducer,

})
