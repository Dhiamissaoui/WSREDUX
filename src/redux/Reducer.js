import { ADDTASK, DELETETASK, DONETASK, EDITTASK, FILTRETASK } from "./Actiontype"

const initialState = {
    tasks: [
        { title: "nekel", isDone: false, id: Math.random() },
        { title: "nor9ed", isDone: false, id: Math.random() },
        { title: "na9ra", isDone: false, id: Math.random() }
    ],
    WordF:'all'

}
const Reducer = (state = initialState, action) => {
    switch (action.type) {
        case ADDTASK: return { ...state, tasks: [...state.tasks, action.payload] }
        case DONETASK: return { ...state, tasks: state.tasks.map((el) => el.id === action.payload ? { ...el, isDone: !el.isDone } : el) }
        case DELETETASK: return { ...state, tasks: state.tasks.filter((el) => el.id !== action.payload) }
        case EDITTASK: return { ...state, tasks:state.tasks.map((el)=> el.id===action.payload.id?{...el,title:action.payload.title}:el)}
        case FILTRETASK: return{...state,WordF:action.payload}
        default: return state

    }

}
export default Reducer