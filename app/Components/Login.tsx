import Link from "next/link";

export default function Login() {
  return (
    <>
      <div>
        <dialog id="my_modal_3" className="modal">
          <div className="modal-box">
            <form method="dialog">
              {/* if there is a button in form, it will close the modal */}
              <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                ✕
              </button>
            </form>
            <h3 className="font-bold text-lg">Login</h3>
            <div className="mt-4">
              <span>Email</span>
              <br />
              <input
                type="email"
                placeholder="Enter your Email"
                className="w-80 px-3 py-1 border rounded-md outline-none mt-2 "
              />
            </div>
            {/* Passward */}

            <div className="mt-4">
              <span>Password</span>
              <br />
              <input
                type="Password"
                placeholder="Enter you Password"
                className="w-80 px-3 py-1 border rounded-md outline-none mt-2 "
              />
            </div>
            <div className="flex justify-around mt-4">
              <button className="bg-pink-500 text-white px-3 py-2 rounded-md hover:bg-pink-700 duration-200 cursor-pointer">
                Login
              </button>

              <p>
                Not Registered?{" "}
                <Link
                  href={"/Signup"}
                  target="_Blank"
                  className="underline text-blue-500 cursor-pointer"
                >
                  Signup
                </Link>
              </p>
            </div>
          </div>
        </dialog>
      </div>
    </>
  );
}
