import EditProductForm from '@/app/components/products/EditProductForm'
import ProductForm from '@/app/components/products/ProductForm'
import GoBackButton from '@/app/components/ui/GoBackButton'
import Heading from '@/app/components/ui/Heading'
import { PrismaClient } from '@prisma/client'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'

const prisma = new PrismaClient()

async function getProductById(id: number) {
    const product = await prisma.product.findUnique({
        where: {
            id
        }
    })

    if(!product) {
        notFound() // invoca not-found
    }

    return product
}

// routing dinamico
export default async function EditProductsPage({params} : {params : Promise< {id: string}>}) {

    const resolvedParams = await params
    const product = await getProductById(+resolvedParams.id)
    console.log(product)
    
  return (
    <>
        <Heading>Editar Producto: {product.name}</Heading>

        <GoBackButton/>

        <EditProductForm>
            <ProductForm 
                product={product}/>
        </EditProductForm>
    </>
  )
}
