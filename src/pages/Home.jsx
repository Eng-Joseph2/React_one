import Header from "./header";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import Rout from "../routers";
import { NavLink } from "react-router-dom";

function Home() {
  return (
    <div>
      <Header />
      <img
        className="w-[300px] border-2 border-blue-500 rounded-full sm:hidden ml-5 mt-10 bg-blue-500"
        src={img1}
      />
      <div className="flex sm:justify-between  sm:px-32 px-3 py-20">
        <div>
          <h1 className="sm:text-5xl font-semibold text-3xl ">
            Welcome My Website
          </h1>
          <p className="mt-5  sm:w-[550px] w-[330px] leading-loose">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Alias
            voluptatem quam magnam, consectetur iste obcaecati est velit
            consequuntur non itaque dolorem ducimus placeat error, vitae beatae
            earum maiores dolores maxime!
          </p>

          <button className="mt-4 px-12 py-3 bg-blue-500 rounded-xl">
            Read More
          </button>
        </div>
        <img
          className="w-[300px] border-2 border-blue-500 rounded-full hidden sm:block bg-blue-500"
          src={img1}
        />
      </div>

      <div className="flex justify-between sm:px-24 px-3 mt-10">
        <h1 className="sm:text-4xl text-3xl  font-semibold ">my projects</h1>
        <NavLink to="/View">
          <button className="px-9 py-2 bg-red-500 ml-3 sm:mt-8 rounded-xl text-white">
            View
          </button>
        </NavLink>
      </div>

      <div className="sm:flex block justify-between space-y-7 sm:px-20 px-4 gap-6 py-14">
        <div className=" border-2 border-blue-500 h-[300px] w-[300px] sm:h-[336px] sm:w-[320px] rounded-lg bg-blue-500 ">
          <img
            className="sm:w-[300px]   ml-1 mt-3 rounded-lg"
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
          <img className="w-[260px]  ml-1 mt-3 rounded-lg" src={img3} alt="" />
          <h1 className="text-xl mt-2 ml-3 font-bold">
            i love desiging dashbord
          </h1>
          <button className="px-9 py-2 bg-red-500 ml-3 mt-8 rounded-xl ">
            veiw
          </button>
        </div>

        <div className=" border-2 border-blue-500 h-[346px] w-[320px] rounded-lg bg-blue-500 ">
          <img className="w-[300px]  ml-1 mt-3 rounded-lg" src={img4} alt="" />
          <h1 className="text-xl mt-2 ml-3 font-bold">
            i love desiging dashbord
          </h1>
          <button className="px-9 py-2 bg-red-500 ml-3 mt-10 rounded-xl ">
            veiw
          </button>
        </div>
      </div>
      <Rout />
    </div>
  );
}
export default Home;
