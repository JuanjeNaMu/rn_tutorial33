import { Coche } from "@/model/Types"
import {create} from "zustand"

type CocheCompartido={
    coche:Coche,
    setCoche: (coche:Coche)=>void
}

const COCHE_INICIAL:Coche = {
    id:0,
    marca:"",
    modelo: "",
    año:0,
    color:"",
    precio:0,
}

export const useCoche = create<CocheCompartido>((set) => ({
    coche: COCHE_INICIAL,
    setCoche: (c: Coche) => {
        set({ coche: c })
    }
}))