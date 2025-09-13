'use client'

import { TbTriangleFilled } from "react-icons/tb";
import { BiMoviePlay } from "react-icons/bi";
import { RiPencilLine } from "react-icons/ri";
import { LiaImdb } from "react-icons/lia";
import Tiptap from "@/components/tipTap/TipTap";
import AddMovieInput from "@/components/addMovieInput/AddMovieInput";

export default function AdminPanelEditMoviePageContent() {
  return (
    <>
      <div className="col grow-1 sm:pl-20 sm:pr-14 sm:pb-10">
        <div className="edit-movie bg-black w-full sm:rounded-md sm:border border-gray-400 sm:mt-28 p-5 relative h-auto mt-14">
          <TbTriangleFilled className="absolute text-orange-400 text-2xl -left-3 top-[22px] rotate-90 " />
          <h1 className="text-white text-xl font-bold">Edit movie</h1>
          <div className="edit-movie-container mt-5">
            <form>
              <div className="import-images w-full flex flex-wrap lg:justify-start justify-center">
                <div className="col w-3/5 lg:w-1/4 p-2 order-2 lg:order-0">
                  <div className="input-container relative w-full h-[380px] bg-gray-800 rounded-md cursor-pointer overflow-hidden group">
                    <input
                      required
                      id="file_input"
                      className="hidden"
                      type="file"
                    />
                    <label
                      htmlFor="file_input"
                      className="label cursor-pointer flex justify-center items-center text-4xl h-full text-gray-400"
                    >
                      <BiMoviePlay />
                    </label>
                    <span className="absolute text-2xl group pointer-events-none flex justify-center w-full p-2 text-gray-400 bg-gray-950/40 -bottom-10 transition-all duration-300 group-hover:bottom-0">
                      <RiPencilLine />
                    </span>
                  </div>
                </div>
                <div className="col w-full lg:w-3/4  p-2">
                  <div className="input-container relative w-full h-[380px] bg-gray-800 rounded-md cursor-pointer overflow-hidden group">
                    <input
                      required
                      id="file_input"
                      className="hidden"
                      type="file"
                    />
                    <label
                      htmlFor="file_input"
                      className="label cursor-pointer flex justify-center items-center text-4xl h-full text-gray-400"
                    >
                      <BiMoviePlay />
                    </label>
                    <span className="absolute text-2xl group pointer-events-none flex justify-center w-full p-2 text-gray-400 bg-gray-950/40 -bottom-10 transition-all duration-300 group-hover:bottom-0">
                      <RiPencilLine />
                    </span>
                  </div>
                </div>
              </div>
              <div className="movie-info flex flex-wrap mt-14">
                <AddMovieInput title={"Title"} icon={""} />
                <AddMovieInput title={"Genre"} icon={""} />

                <AddMovieInput
                  title={"Rate"}
                  icon={
                    <LiaImdb className="absolute text-orange-400 top-[34px] text-3xl right-2" />
                  }
                />
                <AddMovieInput
                  title={"Time"}
                  icon={
                    <span className="absolute text-orange-400 top-[37px] right-2">
                      min
                    </span>
                  }
                />

                <AddMovieInput
                  title={"Price"}
                  icon={
                    <span className="absolute text-orange-400 top-9 right-2 text-lg">
                      $
                    </span>
                  }
                />
                <div className="col w-full p-2">
                  <div className="input-container flex flex-col items-start gap-3">
                    <label htmlFor="desc" className="text-gray-300 text-sm">
                      Description* :
                    </label>
                    <textarea
                      type="text"
                      id="desc"
                      className="border-gray-300 resize-none caret-orange-400 h-[300px] border-[1px] rounded-sm w-full outline-none text-gray-300 p-2 bg-transparent"
                    />
                  </div>
                </div>
              </div>
              <div className="movie-text-content p-2 mt-10">
                <Tiptap />
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
