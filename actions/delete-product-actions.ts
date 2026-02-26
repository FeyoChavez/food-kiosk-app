"use server"

import { PrismaClient } from '@prisma/client'
import { revalidatePath } from "next/cache"

const prisma = new PrismaClient()

export async function deleteProduct(id: number) {
    try {
        await prisma.product.delete({
            where: {
                id
            }
        })

        // actualizamos la vista para que el producto desaparezca al instante
        revalidatePath('/admin/products')
        
    } catch (error) {
        console.log(error)
        
    }
}