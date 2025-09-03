import {useContext} from 'react'
import { CartContext } from '@/providers/CartContext'

export function useCart (){
    const context = useContext(CartContext)

    if(context == undefined){
        throw new Error('use cart must be used withen the cart provider')
    }else{
        return context
    }

}