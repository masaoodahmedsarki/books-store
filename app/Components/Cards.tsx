import Image from "next/image";
export default function Cards({ item }) {
  console.log(item);
  return (
    <>
      <div className="mt-5 my-7 cursor-pointer ">
        <div className="card bg-base-100 w-96 shadow-sm hover:scale-105 duration-200">
          <figure>
            <Image
              src={require("../../public/worldbook.jpg")}
              alt={item.title || "Book"}
              width={400}
              height={400}
              className="w-full object-cover"
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">
              {item.name}
              <div className="badge badge-secondary">{item.category}</div>
            </h2>
            <p>{item.title}</p>
            <div className="card-actions justify-between">
              <div className=" px-3 py-2 badge badge-outline hover:bg-pink-500 duration-300 hover:text-white">
                ${item.price}
              </div>
              <div className=" px-2 py-2 badge badge-outline hover:bg-pink-500 duration-300 hover:text-white">
                Buy Now
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
