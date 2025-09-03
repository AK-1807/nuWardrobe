import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function AllProducts({products}) {
  return (
    <section className="all-products relative py-[60px]">
      <div className="container">
        <div className="intro text-center mb-[30px]">
            <h2>All Products</h2>
        </div>
        <div className="flex flex-wrap w-full gap-[20px]">
            {
                products.length &&
                products.map((product,i)=>(
                    <div key={i} className="w-[calc(33.33%-20px)] relative">
                        <Link className={"empty-link"} href={`/product/${product?.slug}`}>.</Link>
                        <div className="">
                            {/* <Image src={`https://dev-nuwardrobe.pantheonsite.io/${product.image.filePath}`} alt={"card"} width={500} height={400}/> */}
                            <Image src={`${product.images[0].src}`} alt={"card"} width={500} height={400}/>
                        </div>
                        <div>
                            <h6 className='pb-[3px] mb-[3px] border-b-[1px] border-black'>{product.name}</h6>
                            <span>{product.price}</span>
                        </div>
                    </div>
                ))
            }
            
        </div>
      </div>
    </section>
  )
}
