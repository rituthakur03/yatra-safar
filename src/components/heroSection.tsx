"use client";

export default function HeroSection() {
  return (
    <>
      <div className="flex justify-center items-center ">
        <div className="relative">
          <div className="overflow-hidden flex  rounded-lg shadow-lg">
            <video
            className="object-cover w-full rounded-t-lg md:h-auto   md:rounded-md md:rounded-l-lg md:w-1/2  "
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
              <source src="./images/bg.mp4" type="video/mp4" />
            </video>
            <video
            className="object-cover w-full rounded-t-lg h-1/2 md:h-auto  md:rounded-md md:rounded-l-lg md:w-1/2  "
              autoPlay
              muted
              loop
            >
              <source src="./images/bg.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
    </>
  );
}

