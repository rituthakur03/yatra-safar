"use client";

export default function HeroSection() {
  return (
    <>
      <div className="flex justify-center items-center md:mt-5">
        <div className="relative">
          <div className="overflow-hidden flex  rounded-lg shadow-lg">
            <video
            className="object-cover w-full rounded-t-lg md:h-auto   md:rounded-md md:rounded-l-lg md:w-1/2  "
              autoPlay
              muted
              loop
            >
              <source src="./images/bg2.mp4" type="video/mp4" />
            </video>
            <video
             className="object-cover w-full rounded-t-lg h-1/2 md:h-auto  md:rounded-md md:rounded-l-lg md:w-1/2  "
              autoPlay
              muted
              loop
            >
              <source src="./images/bg.mp4" type="video/mp4" />
            </video>
            <video
            className="object-cover w-full rounded-t-lg h-1/2 md:h-auto  md:rounded-md md:rounded-l-lg md:w-1/2  "
              autoPlay
              muted
              loop
            >
              <source src="./images/bg3.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
    </>
  );
}

{
  /* <video autoPlay muted loop className="absolute w-full h-full object-cover top-0 left-0 z-0">
            <source src="./images/bg.mp4" type="video/mp4" />
          </video> */
}
