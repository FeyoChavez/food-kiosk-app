import Heading from "@/app/components/ui/Heading";
import Link from "next/link";

export default function notFound() {
  return (
    <div className="text-center">
        <Heading>Producto No Encontrado</Heading>
        <Link
            href='/admin/products'
            className="bg-amber-400 hover:bg-amber-300 text-black px-10 py-3 text-xl text-center font-bold
            cursor-pointer w-full lg:w-auto">
            Ir a Productos
        </Link>
    </div>
  )
}
