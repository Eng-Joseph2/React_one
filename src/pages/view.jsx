import Header from "./header";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import Rout from "../routers";

function Veiw() {
  return (
    <div>
      <Header />
      <div>
        <div className="sm:flex justify-between sm:px-20 block px-4 gap-6 py-14 space-y-3">
          <div className=" border-2 border-blue-500 h-[336px] w-[320px] rounded-lg bg-blue-500 ">
            <img
              className="w-[300px]  ml-1 mt-3 rounded-lg"
              src={img2}
              alt=""
            />
            <h1 className="text-xl mt-2 ml-3 font-bold">
              i love desiging dashbord
            </h1>
            <button className="px-9 py-2 bg-red-500 ml-3 mt-8 rounded-xl ">
              veiw
            </button>
          </div>

          <div className=" border-2 border-blue-500 h-[346px] w-[320px] rounded-lg bg-blue-500 ">
            <img
              className="w-[260px]  ml-1 mt-3 rounded-lg"
              src={img3}
              alt=""
            />
            <h1 className="text-xl mt-2 ml-3 font-bold">
              i love desiging dashbord
            </h1>
            <button className="px-9 py-2 bg-red-500 ml-3 mt-8 rounded-xl ">
              veiw
            </button>
          </div>

          <div className=" border-2 border-blue-500 h-[346px] w-[320px] rounded-lg bg-blue-500 ">
            <img
              className="w-[300px]  ml-1 mt-3 rounded-lg"
              src={img4}
              alt=""
            />
            <h1 className="text-xl mt-2 ml-3 font-bold">
              i love desiging dashbord
            </h1>
            <button className="px-9 py-2 bg-red-500 ml-3 mt-10 rounded-xl ">
              veiw
            </button>
          </div>
        </div>

        <div className="sm:flex justify-between sm:px-20 px-4 space-y-4 gap-6 py-14">
          <div className=" border-2 border-blue-500 h-[336px] w-[320px] rounded-lg bg-blue-500 ">
            <img
              className="w-[300px]  ml-1 mt-3 rounded-lg"
              src={img2}
              alt=""
            />
            <h1 className="text-xl mt-2 ml-3 font-bold">
              i love desiging dashbord
            </h1>
            <button className="px-9 py-2 bg-red-500 ml-3 mt-8 rounded-xl ">
              veiw
            </button>
          </div>

          <div className=" border-2 border-blue-500 h-[346px] w-[320px] rounded-lg bg-blue-500 ">
            <img
              className="w-[260px]  ml-1 mt-3 rounded-lg"
              src={img3}
              alt=""
            />
            <h1 className="text-xl mt-2 ml-3 font-bold">
              i love desiging dashbord
            </h1>
            <button className="px-9 py-2 bg-red-500 ml-3 mt-8 rounded-xl ">
              veiw
            </button>
          </div>

          <div className=" border-2 border-blue-500 h-[346px] w-[320px] rounded-lg bg-blue-500 ">
            <img
              className="w-[300px]  ml-1 mt-3 rounded-lg"
              src={img4}
              alt=""
            />
            <h1 className="text-xl mt-2 ml-3 font-bold">
              i love desiging dashbord
            </h1>
            <button className="px-9 py-2 bg-red-500 ml-3 mt-10 rounded-xl ">
              veiw
            </button>
          </div>
        </div>

        <div className="sm:flex justify-between sm:px-20 px-4 space-y-4 gap-6 py-14">
          <div className=" border-2 border-blue-500 h-[336px] w-[320px] rounded-lg bg-blue-500 ">
            <img
              className="w-[300px]  ml-1 mt-3 rounded-lg"
              src={img2}
              alt=""
            />
            <h1 className="text-xl mt-2 ml-3 font-bold">
              i love desiging dashbord
            </h1>
            <button className="px-9 py-2 bg-red-500 ml-3 mt-8 rounded-xl ">
              veiw
            </button>
          </div>

          <div className=" border-2 border-blue-500 h-[346px] w-[320px] rounded-lg bg-blue-500 ">
            <img
              className="w-[260px]  ml-1 mt-3 rounded-lg"
              src={img3}
              alt=""
            />
            <h1 className="text-xl mt-2 ml-3 font-bold">
              i love desiging dashbord
            </h1>
            <button className="px-9 py-2 bg-red-500 ml-3 mt-8 rounded-xl ">
              veiw
            </button>
          </div>

          <div className=" border-2 border-blue-500 h-[346px] w-[320px] rounded-lg bg-blue-500 ">
            <img
              className="w-[300px]  ml-1 mt-3 rounded-lg"
              src={img4}
              alt=""
            />
            <h1 className="text-xl mt-2 ml-3 font-bold">
              i love desiging dashbord
            </h1>
            <button className="px-9 py-2 bg-red-500 ml-3 mt-10 rounded-xl ">
              veiw
            </button>
          </div>
        </div>
      </div>
      <Rout />
    </div>
  );
}
export default Veiw;
