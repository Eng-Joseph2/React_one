import Header from "./header";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import Rout from "../routers";

function About() {
  return (
    <div>
      <Header />
      <img
        className="w-[300px] border-2 border-blue-500 rounded-full sm:hidden ml-5 mt-10 bg-blue-500"
        src={img1}
      />
      <div className="flex justify-between sm:px-32 px-5 py-20">
        <div>
          <h1 className="sm:text-6xl text-7xl font-semibold ">Who I Am </h1>
          <p className="mt-5  sm:w-[550px] w-[330px] leading-loose">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Alias
            voluptatem quam magnam, consectetur iste obcaecati est velit
            consequuntur non itaque dolorem ducimus placeat error, vitae beatae
            earum maiores dolores maxime!
          </p>
          <button className="mt-4 px-12 py-3 bg-red-500 rounded-xl">
            Read More
          </button>
        </div>
        <img
          className=" sm:block hidden  w-[300px] border-2 border-blue-500 rounded-full bg-blue-500"
          src={img1}
        />
      </div>
      <div className="flex justify-between sm:px-24 px-3 mt-10">
        <h1 className="sm:text-4xl text-3xl  font-semibold  ">my projects</h1>
        <button className="px-10 py-2 bg-red-500 rounded-2xl text-white text-xl">
          View All
        </button>
      </div>

      <div className="sm:flex justify-between sm:px-20 px-5 space-y-5 gap-6 py-14">
        <div className=" border-2 border-blue-500 h-[336px] w-[320px] rounded-lg bg-blue-500 ">
          <img className="w-[300px]  ml-1 mt-3 rounded-lg" src={img2} alt="" />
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

          <button className="px-9 py-2 bg-red-500 ml-3 mt-8 rounded-xl text-white">
            View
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
export default About;
