"use client";
import ProductCard from "@/components/ui/prduct-card";
import { statusList } from "@/data/status-list-data";
import { vendreProductData } from "@/data/vendre-product-data";
import { usePathname } from "next/navigation";

const VendreProductLocation = () => {
  const pathname = usePathname();
  return (
    <div className={`${pathname === "/maisons-a-vendre" ? "px-6" : ""}`}>
      <div className="mt-6 mb-8">
        <p className="text-accent">{vendreProductData.length} résultat(s)</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <div className="order-2 lg:order-1 relative z-30 lg:z-auto bg-secondary box-shadow-vend-sm lg:shadow-none lg:bg-transparent p-4 lg:p-0 rounded-[20px] lg:rounded-none">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
              {vendreProductData.map((product, index) => (
                <ProductCard
                  key={index}
                  product={product}
                />
              ))}
            </div>
          </div>
          {/* map */}

          <div className="w-full h-[75vh] sticky top-4 bg-gray-200 rounded-lg order-1 lg:order-2">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8354345093863!2d144.95373631531562!3d-37.81627927975171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf4c37a1de94938b3!2sMelbourne%20CBD!5e0!3m2!1sen!2sau!4v1633081826430!5m2!1sen!2sau"
              className="w-full h-full rounded-lg"
              allowFullScreen=""
              loading="lazy"
            ></iframe>
            <div className="hidden mt-4 px-3 bg-white xl:flex flex-wrap items-center justify-evenly h-10 rounded-lg">
              {statusList.map((status, index) => (
                <div
                  key={index}
                  className="flex items-center gap-1 py-2"
                >
                  <div
                    className={`w-[15px] h-[15px] rounded-full ${status.color}`}
                  ></div>
                  <p className="text-black font-dm-sans">{status.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendreProductLocation;
