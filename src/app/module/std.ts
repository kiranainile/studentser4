



export interface Istudent{
    stdId: any;
    fname: string;
    lname: string;
    email: string;
    contact:any
    
    isActive:boolean;
}
export interface IstudentsRes{
    msg:string
    data:Istudent
}

export interface IRes<t>{
    msg:string
    data:t
}
