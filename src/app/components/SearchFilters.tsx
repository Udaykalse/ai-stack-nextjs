// "use client";
// import { useRouter } from "next/navigation";
// import React from "react";
// import { IoIosSearch } from "react-icons/io";

// const SearchFilters = () => {

//     const handleSearch=(e:React.FormEvent)=>{
//         // eslint-disable-next-line react-hooks/rules-of-hooks
//         const router =useRouter();
//         e.preventDefault();
//         const formData=new Formdata(e.currentTarget as HTMLFormElement);
//         const query=formData.get("q")?.toString().trim();    
//         if(query) router .push(`/?q=${encodeURIComponent(query)}`);
//     }
//   return (
//     <form className="w-full max-w-2xl mx-auto" onSubmit={handleSearch}>
//       <div className="relative mb-5">
//         <input
//           type="text"
//           name="q"
//           placeholder="search for products..."
//           className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:to-blue-500"
//         />
//         <IoIosSearch className="absolute left-3 top-3.5 h-5 w-5 text-gray-400"/>
//       </div>
//     </form>
//   );
// };

// export default SearchFilters;

"use client";
import { useRouter } from "next/navigation";
import React from "react";
import { IoIosSearch } from "react-icons/io";

const SearchFilters = () => {
  const router = useRouter(); 

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement); 
    const query = formData.get("q")?.toString().trim();
    if (query) router.push(`/?q=${encodeURIComponent(query)}`);
  };

  return (
    <form className="w-full max-w-2xl mx-auto" onSubmit={handleSearch}>
      <div className="relative mb-5">
        <input
          type="text"
          name="q"
          placeholder="search for products..."
          className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:to-blue-500"
        />
        <IoIosSearch className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
      </div>
    </form>
  );
};

export default SearchFilters;
