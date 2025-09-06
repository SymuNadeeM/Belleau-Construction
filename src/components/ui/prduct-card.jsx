import Link from "next/link";
import { FaHeart } from "react-icons/fa";
import { MdOutlineBathroom, MdOutlineBed } from "react-icons/md";
import { RiStairsLine } from "react-icons/ri";

const ProductCard = ({ product }) => {
  const statusStyles = {
    "Disponible dès maintenant": "bg-[#3DD363]",
    "En construction": "bg-[#FDB104]",
    "Maison modèle": "bg-[#2E7FE8]",
    Vendu: "bg-[#FC0101]",
    "Offre reçue": "bg-[#CC29EC]",
  };

  const slug = product.title?.toLowerCase().trim().replace(/\s+/g, "-");

  return (
    <div className="rounded-[12px] relative">
      <Link href={`/modeles-de-maison-neuve/propriete-a-vendre-${slug}`}>
        <img
          src={product.image}
          alt={product.title}
          className="rounded-tr-[12px] rounded-tl-[12px] w-full"
        />
      </Link>
      {/* Absolute Positioning for Labels */}
      <div className="flex items-center gap-3 absolute top-4 left-4">
        {product.isCoupDeCoeur && (
          <div className="bg-black text-white py-1 px-4 rounded-full h-9 flex items-center gap-2">
            <FaHeart /> Coup de coeur
          </div>
        )}
        {product.isNouveaute && (
          <div className="bg-black text-white py-1 px-4 rounded-full h-9 flex items-center">
            Nouveauté
          </div>
        )}
      </div>
      {/* Absolute Positioning for Status */}
      {product.status && (
        <div className="absolute top-4 left-4 flex items-center gap-2 bg-white px-4 py-1 h-9 rounded-full">
          <span
            className={`w-[15px] h-[15px] rounded-full ${statusStyles[product.status]}`}
          />
          <span className="text-black font-dm-sans">{product.status}</span>
        </div>
      )}
      <div className="p-5 bg-white space-y-4 rounded-bl-[12px] rounded-br-[12px]">
        <div className="space-y-0.5">
          <p className="text-black font-dm-sans">Immeuble locatif</p>
          <Link
            href={`/modeles-de-maison-neuve/propriete-a-vendre-${slug}`}
            className="text-[26px] leading-8 font-medium text-black font-jost uppercase"
          >
            {product.title}
          </Link>
        </div>
        <div className="flex items-end justify-between gap-1 ">
          <div>
            <p className="text-sm font-dm-sans text-black">À partir de</p>
            <h5 className="text-xl font-dm-sans font-semibold text-black">
              {product.price}
            </h5>
            <p className="text-sm font-dm-sans text-black">{product.taxes}</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <MdOutlineBathroom size={20} />
              <p className="text-lg font-dm-sans text-black">
                {product.bathrooms}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <MdOutlineBed size={20} />
              <p className="text-lg font-dm-sans text-black">
                {product.bedrooms}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <RiStairsLine size={20} />
              <p className="text-lg font-dm-sans text-black">
                {product.floors}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
