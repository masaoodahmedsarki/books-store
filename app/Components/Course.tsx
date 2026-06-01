import Link from "next/link";
import list from "../../public/list.json";
import Cards from "./Cards";
export default function Course() {
  console.log(list);
  return (
    <>
      <div
        id="course"
        className="max-w-screen-2xl container mx-auto md:px-20 px-4"
      >
        <div className="mt-25  items-center justify-center text-center ">
          <h1 className="text-2xl font-bold md:text-4xl text-pink-700">
            Courses Here!
          </h1>
          <h1 className=" mt-2 text-2xl font-bold md:text-4xl">
            We're delighted to have you{" "}
            <span className="text-pink-500">Here! :)</span>
          </h1>

          <p className="mt-7">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsum,
            neque facere, reprehenderit voluptatem, autem ipsam odit praesentium
            eum laudantium aspernatur architecto vero voluptate similique cumque
            quisquam eligendi necessitatibus ad! Omnis id beatae incidunt
            quisquam eligendi necessitatibus ad! Omnis id beatae incidunt
            quisquam eligendi necessitatibus ad! Omnis id beatae incidunt
            corporis.loren1
          </p>
          <Link href="#home">
            <button className="mt-6 bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300">
              Back
            </button>
          </Link>
        </div>

        <div className="object-cover mt-5 my-7 grid grid-cols-1 md:grid-cols-3 ">
          {list.map((item) => (
            <Cards key={item.id} item={item} />
          ))}
        </div>
      </div>
    </>
  );
}
