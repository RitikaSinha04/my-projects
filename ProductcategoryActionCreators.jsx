import { ADD_PRODUCT, GET_PRODUCT, DELETE_PRODUCT, UPDATE_PRODUCT } from "../Contants";

export function createProduct(data){
    //"maincategory Action",data);
     return{
         type:ADD_PRODUCT,
         payload:data
     }
         
 }

export function getProduct(){
    return{
        type:GET_PRODUCT,
        
    }
}

export function updateProduct(data) {
    return {
        type: UPDATE_PRODUCT,
        payload: data // 'payload' instead of 'playlod'
    };
}




export function deletProduct(data){
    return{
        type:DELETE_PRODUCT,
        payload:data
    }
        
}