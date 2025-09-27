import { configureStore } from "@reduxjs/toolkit";
import CreatSagaMiddleware from "redux-saga"
import RootSaga from "./Sagas/RootSaga"
import RootReducer from "./Reducers/RootReducer"
const SagaMiddleware = CreatSagaMiddleware()

const Store = configureStore({
    reducer: RootReducer,
    middleware: () => [SagaMiddleware]
})
export default Store
SagaMiddleware.run(RootSaga)
