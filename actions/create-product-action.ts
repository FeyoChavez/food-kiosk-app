"use server"

import { ProductSchema } from "@/src/schema"
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
  
export async function createProduct (data : unknown) {
    const result = ProductSchema.safeParse(data)
    if(!result.success) {
        return {
            errors: result.error.issues
        }
    }

    await prisma.product.create({
        data : result.data
    })

}