
import { ADD_SUBCATEGORY, GET_SUBCATEGORY, DELETE_SUBCATEGORY, UPDATE_SUBCATEGORY } from "../Contants";

export function createSubcategory(data){
    //"maincategory Action",data);
     return{
         type:ADD_SUBCATEGORY,
         payload:data
     }
         
 }

export function getSubcategory(){
    return{
        type:GET_SUBCATEGORY,
        
    }
}

export function updateSubcategory(data) {
    return {
        type: UPDATE_SUBCATEGORY,
        payload: data // 'payload' instead of 'playlod'
    };
}




export function deletSubcategory(data){
    return{
        type:DELETE_SUBCATEGORY,
        payload:data
    }
        
}