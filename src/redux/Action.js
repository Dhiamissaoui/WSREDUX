import { ADDTASK, DELETETASK, DONETASK, EDITTASK, FILTRETASK } from "./Actiontype"

export const addtask=(payload)=>{
    return(
        {type:ADDTASK,
            payload
        }
    )
}

export const donetask=(payload)=>{
    return(
        {type:DONETASK,
            payload
        }
    )
}
export const deletetask=(payload)=>{
    return(
        {
            type:DELETETASK,
            payload
        }
    )
}
export const edittask=(payload)=>{
    return(
        {
            type:EDITTASK,
            payload
        }
    )
}

export const filtretask=(payload)=>{
    return(
        {
            type:FILTRETASK,
            payload
        }
    )
}