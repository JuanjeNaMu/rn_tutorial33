import { Router } from "expo-router";

export function navegarError(router: Router, mensaje:string, detalle?:string){
    router.push({
        pathname:"/error",
        params:{mensaje,detalle}
    })
}