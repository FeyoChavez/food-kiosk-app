'use client'

import { deleteProduct } from "@/actions/delete-product-actions"
import { toast } from "react-toastify"
import Swal from 'sweetalert2' 
import { TrashIcon } from '@heroicons/react/24/outline'

type DeleteProductButtonProps = {
    productId: number
}

export default function DeleteProductButton({ productId }: DeleteProductButtonProps) {
    
    const handleDelete = async () => {
        const result = await Swal.fire({
            title: '¿Eliminar producto?',
            text: "Esta acción no se puede deshacer",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33', // confirmar
            cancelButtonColor: '#3085d6', // cancelar
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'
        })

        if (result.isConfirmed) {
            await deleteProduct(productId)
            toast.success('Producto Eliminado')
        }
    }

    return (
        <button
            type="button"
            onClick={handleDelete}
            className="text-red-600 hover:text-red-800 cursor-pointer"
        >
            <i><TrashIcon className="h-6 w-6" /></i> 
            <span className="sr-only">Eliminar</span>
        </button>
    )
}