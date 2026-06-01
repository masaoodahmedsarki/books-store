import Image from "next/image";

export default function Banner() {
  return (
    <>
      <div
        id="home"
        className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10"
      >
        <div className="order-2 md:order-1 w-full md:1/2 mt-12 md:mt-32 ">
          <div className="space-y-8">
            <h1 className="text-2xl font-bold">
              Hello, Welcomes here to learn something{" "}
              <span className="text-pink-500">new everyday!!!</span>{" "}
            </h1>
            <p className="text-xl">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Unde,
              reiciendis porro ullam eos deleniti in iure tempora nobis soluta
              nihil? Asperiores voluptatem voluptas
            </p>
            <label className="input validator w-full md:1/2 ">
              <svg
                className="h-[1em] opacity-50"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </g>
              </svg>
              <input
                type="email"
                placeholder="Enter your email to login"
                required
              />
            </label>
            <div className="validator-hint hidden">
              Enter valid email address
            </div>

            <button className="bg-pink-500 font-bold text-white px-3 py-2 rounded-2xl border-1 hover:bg-white hover:text-black cursor-pointer shadow-2xl">
              Secondary
            </button>
          </div>
        </div>

        <div className="order-1 w-full md:1/2">
          <Image
            className="object-cover object-center rounded mx-auto w-[35rem]"
            alt="storebook"
            width={500}
            height={500}
            src={require("../../public/masood.jpg")}
          />
        </div>
      </div>
    </>
  );
}
