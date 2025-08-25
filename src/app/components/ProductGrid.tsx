
// "use client"
// import React, { useEffect, useState } from "react";
// import { Product } from "../types";
// import { useSearchParams } from "next/navigation";
// import ProductCard from "./ProductCard";

// const ProductGrid = () => {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(false);
//   const searchParams = useSearchParams();
//   console.log("This search Params:---", searchParams.get("q"));

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         setLoading(true);
//         const query = searchParams.get("q");
//         const response = await fetch("/api/search", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             query,
//           }),
//         });
//         const data = await response.json();
//         setProducts(data);
//       } catch (error) {
//         console.log("Failed To fetch products:-  ", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, [searchParams]);

//   if (loading) return <div className="text-gray-500 text-center mt-5">...Loading</div>;

//   if (!products.length) {
//     return (
//       <p className="text-gray-500 text-center mt-5">
//         No product Found , Try something new{" "}
//       </p>
//     );
//   }
//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//       {products.map((product: any) => (
//         <ProductCard key={product.id} product={product} />
//       ))}
//     </div>
//   );
// };

// export default ProductGrid;
"use client";
import React, { useEffect, useState } from "react";
import { Product } from "../types";
import { useSearchParams } from "next/navigation";
import ProductCard from "./ProductCard";

const ProductGrid = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  console.log("This search Params:---", searchParams.get("q"));

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const query = searchParams.get("q");
        const response = await fetch("/api/search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query }),
        });
        const data: Product[] = await response.json(); // 👈 type cast response
        setProducts(data);
      } catch (error) {
        console.log("Failed To fetch products:-  ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [searchParams]);

  if (loading)
    return (
      <div className="text-gray-500 text-center mt-5">...Loading</div>
    );

  if (!products.length) {
    return (
      <p className="text-gray-500 text-center mt-5">
        No product Found, Try something new
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product: Product) => ( // ✅ use Product type
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
