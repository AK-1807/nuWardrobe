"use client"
import {useState} from 'react'
import Image from 'next/image'
import BuyAndCartBtn from './BuyAndCartBtn'


export default function ProductDetail({pd}) {
  const [quantity, setQuantity] = useState(1)
  const handleChange = (e) => {
    const newValue = parseInt(e.target.value, 10) || 1;
    setQuantity(newValue);
  };
  return (
    <section className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Image Gallery */}
      <div>
        <div className="mt-4 flex flex-wrap space-x-2 ">
          {/* {pd.galleryImages.nodes.map((img, idx) => (
            <Image
              key={idx}
              src={`https://dev-nuwardrobe.pantheonsite.io/${img.filePath}`}
              alt={img.altText}
              width={400}
              height={400}
              className="object-cover !mr-0 rounded border hover:border-gray-400 cursor-pointer"
            />
          ))} */}
          
          {pd.images.map((img, idx) => (
            <Image
              key={idx}
              src={`${img.src}`}
              alt={img.alt}
              width={400}
              height={400}
              className="object-cover !mr-0 rounded border hover:border-gray-400 cursor-pointer"
            />
          ))}
        </div>
      </div>

      {/* Product Details */}
      <div>
        {/* Breadcrumbs */}
       
        <h1 className="text-2xl lg:text-3xl font-bold mb-2">{pd?.name}</h1>

        <div className="mb-4">
          {pd?.onSale ? (
            <div>
              <span className="text-xl lg:text-2xl font-semibold text-red-600">
                {pd?.salePrice}
              </span>{' '}
              <span className="line-through text-gray-500">
                {pd?.price}
              </span>
            </div>
          ) : (
            <div className="text-xl lg:text-2xl font-semibold">
              {pd?.price}
            </div>
          )}
        </div>

        {pd?.stock <= 5 && (
          <p className="text-sm text-red-600 mb-4">
            Hurry! Only {pd?.stock} left in stock.
          </p>
        )}

        <div className="prose prose-sm max-w-none mb-6">
          <div dangerouslySetInnerHTML={{ __html: pd?.description }} />
        </div>

        {/* Variant & Quantity */}
        <div className="space-y-4 mb-6">
          {/* <label className="block text-sm font-medium">Size</label>
          <select className="border rounded px-3 py-2 w-32">
            {product.sizes.map((size) => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select> */}

          <label className="block text-sm font-medium">Quantity</label>
          <input
            type="number"
            min="1"
            defaultValue="1"
            className="border rounded px-3 py-2 w-20"
            onChange={handleChange}
          />
        </div>
        {console.log(pd)}
        {/* Action Buttons */}
        <BuyAndCartBtn 
          // pId={pd.productId} 
          pId={pd.id} 
          q={quantity} 
          variationId={pd.variations?.nodes?.[0]?.databaseId || null} 
        />
        {/* Debug info */}
        <div className="mt-4 text-xs text-gray-500">
          <p>Product ID: {pd.productId}</p>
          <p>Variation ID: {pd.variations?.nodes?.[0]?.databaseId || 'None'}</p>
          <p>Product Type: {pd.__typename}</p>
        </div>

        {/* Additional Info */}
        <div className="mt-8 border-t pt-6 space-y-4">
          <details>
            <summary className="font-medium cursor-pointer">Delivery & Returns</summary>
            <p className="mt-2 text-sm text-gray-600">{pd?.deliveryInfo}</p>
          </details>
          <details>
            <summary className="font-medium cursor-pointer">Size Guide</summary>
            <p className="mt-2 text-sm text-gray-600">{pd?.sizeGuide}</p>
          </details>
        </div>
      </div>
    </section>
  )
}
