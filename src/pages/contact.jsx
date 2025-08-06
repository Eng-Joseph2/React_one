import Rout from "../routers";
import Header from "./header";

function Contact() {
  return (
    <div>
      <Header />
      <div className="flex justify-center items-center   ">
        <form className="bg-blue-500 sm:w-[900px] sm:h-[500px] w-[800px] h-[400px] mt-10 rounded-lg px-12 py-4 space-y-7  ">
          <input
            className="w-96 h-10 rounded-lg px-5"
            type="text"
            placeholder="Enter your First name"
          />
          <br></br>
          <input
            className="w-96 h-10 rounded-lg px-5"
            type="text"
            placeholder="Enter your second name"
          />{" "}
          <br></br>
          <input
            className="w-96 h-10 rounded-lg px-5"
            type="Gmail"
            placeholder="Enter your Email"
          />{" "}
          <br></br>
          <input
            className="w-96 h-10 rounded-lg px-5"
            type="password"
            placeholder="Enter your password"
          />{" "}
          <br></br>
          <input
            className="w-96 h-10 rounded-lg px-5"
            type="password"
            placeholder="Enter your confirm passwoed"
          />{" "}
          <br></br>
          <button className="px-8 py-3 bg-white text-black text-xl rounded-2xl ">
            Cancel
          </button>
          <button className="px-9 py-3 bg-white text-black text-xl rounded-2xl ml-9 ">
            Save
          </button>
        </form>
      </div>
      <Rout />
    </div>
  );
}
export default Contact;
