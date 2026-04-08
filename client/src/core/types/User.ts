export interface User{
    id:string,
    email:string,
    displayName:string,
    imageUrl?:string,
    token:string
}
export interface RegisterCred{
    email:string,
    username:string,
    password:string
}
export interface LoginCreds{
    email:string,
    password:string
}