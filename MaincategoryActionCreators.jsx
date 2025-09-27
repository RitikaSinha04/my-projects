import { ADD_MAINCATEGORY, GET_MAINCATEGORY, DELETE_MAINCATEGORY, UPDATE_MAINCATEGORY } from "../Contants";

export function createMaincategory(data){
    //"maincategory Action",data);
     return{
         type:ADD_MAINCATEGORY,
         payload:data
     }
         
 }

export function getMaincategory(){
    return{
        type:GET_MAINCATEGORY,
        
    }
}

export function updateMaincategory(data) {
    return {
        type: UPDATE_MAINCATEGORY,
        payload: data // 'payload' instead of 'playlod'
    };
}




export function deletMaincategory(data){
    return{
        type:DELETE_MAINCATEGORY,
        payload:data
    }
        
}