"use server"

import { ProductSchema } from "@/src/schema"
import { PrismaClient } from '@prisma/client'
import { revalidatePath } from "next/cache"

const prisma = new PrismaClient()

export async function updateProduct(data: unknown, id: number) {
    const result = ProductSchema.safeParse(data)

    if(!result.success) {
        return {
            errors: result.error.issues
        }
    }

    await prisma.product.update({
        where : {
            id
        },
        data : result.data
    })
    revalidatePath('/admin/products')
}