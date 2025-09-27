import { ADD_WISHLIST_REDUCER, GET_WISHLIST_REDUCER, DELETE_WISHLIST_REDUCER } from "../Contants";
export default function WishlistReducer(state = [], action) {
    let newState, index
    switch (action.type) {
        case ADD_WISHLIST_REDUCER:
            newState = state
            newState.push(action.payload)
            console.log("In reducer",newState);
            return newState
        case GET_WISHLIST_REDUCER:
            return action.payload

        case DELETE_WISHLIST_REDUCER:
                newState = state.filter(item => item.id !== action.payload.id)
                return newState
        // case DELETE_WISHLIST_REDUCER:
        //     const itemId = action.payload.id;
        //     newState = state.filter(item => item.id !== itemId)
        //     return newState

        default:
            return state
    }
}