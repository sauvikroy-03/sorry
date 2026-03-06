import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-pink-50">
      <div className="text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-8">
          Sorry baby ❤️❤️❤️.Agli baar se nhi hoga.. .. I Love you
        </h1>
        <div className="rose animate-swing">
          <div className="petal petal1"></div>
          <div className="petal petal2"></div>
          <div className="petal petal3"></div>
          <div className="petal petal4"></div>
          <div className="petal petal5"></div>
          <div className="petal petal6"></div>
          {/* <div className="inner-petal inner1"></div>
          <div className="inner-petal inner2"></div>
          <div className="inner-petal inner3"></div> */}
          <div className="center"></div>
          <div className="stem"></div>
          <div className="leaf"></div>
        </div>
        <h4 className="text-4xl md:text-6xl font-bold text-gray-800 mb-8">
          Le nachta hua Fuul......hope maaf kar de
        </h4>
      </div>
    </div>
  );
}
