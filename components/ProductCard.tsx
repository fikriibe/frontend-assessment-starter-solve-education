import { useCallback } from "react";

export function ProductCard({ product }: { product: any }) {

  const onClick = useCallback(() => alert(`Added ${product.name}`), [product])

  return (
    <div className="card" onClick={onClick}>
      <img src={product.image} width={200} height={200} />
      <h2>{product.name}</h2>
      <div dangerouslySetInnerHTML={{ __html: product.description }} />
      <p>${product.price}</p>
    </div>
  );
}
