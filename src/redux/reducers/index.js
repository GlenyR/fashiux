import { combineReducers } from "redux";    
import { productReducer } from "./productReduce";

const rootReducer = combineReducers({
    product: productReducer,
});

export default rootReducer;
