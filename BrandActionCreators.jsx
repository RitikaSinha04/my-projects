import { ADD_BRAND, GET_BRAND, DELETE_BRAND, UPDATE_BRAND } from "../Contants";

export function createBrand(data){
    //"maincategory Action",data);
     return{
         type:ADD_BRAND,
         payload:data
     }
         
 }

export function getBrand(){
    return{
        type:GET_BRAND,
        
    }
}

export function updateBrand(data) {
    return {
        type: UPDATE_BRAND,
        payload: data // 'payload' instead of 'playlod'
    };
}




export function deletBrand(data){
    return{
        type:DELETE_BRAND,
        payload:data
    }
        
}