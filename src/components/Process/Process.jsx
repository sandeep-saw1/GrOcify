import React from "react";
import { FaLeaf } from "react-icons/fa";
import { PiFactoryBold } from "react-icons/pi";
import { SlBadge } from "react-icons/sl";
import { TbTruckDelivery } from "react-icons/tb";

const steps = [
  {
    id: 1,
    title: "Sourcing",
    description: "It is a long established fact that a reader",
    icon: <FaLeaf />,
  },
  {
    id: 2,
    title: "Manufacturing",
    description: "It is a long established fact that a reader",
    icon: <PiFactoryBold />,
  },
  {
    id: 3,
    title: "Quality Control",
    description: "It is a long established fact that a reader",
    icon: <SlBadge />,
  },
  {
    id: 4,
    title: "Logistics",
    description: "It is a long established fact that a reader",
    icon: <TbTruckDelivery />,
  },
];

const allSteps = steps.map((iteam) => {
  return (
    <div>
      <div className="md:ml-18 border-2 h-17 w-17 flex justify-center items-center rounded-full border-dashed">
        <h1 className="bg-white border-2 h-13 w-13 flex items-center justify-center rounded-full font-bold text-3xl">
          {iteam.id}
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="bg-orange-500  h-10 w-13 text-2xl text-white rounded-full flex items-center justify-center">
          {iteam.icon}
        </div>
        <div>
          <h1>{iteam.title}</h1>
          <p>{iteam.description}</p>
        </div>
      </div>
    </div>
  );
});
const Process = () => {
  return (
    <section className="md:h-65 h-169 w-full px-10 md:px-20 bg-zinc-800/10 mt-10 ">
      <div>
        <h1 className="md:text-5xl text-3xl font-bold flex gap-2">
          <span className="text-orange-500">Our</span> Process
        </h1>
        <div className="h-1 w-32 bg-amber-300 mt-4 mb-10 rounded-full"></div>
      </div>
      <div className="flex md:flex-row flex-col justify-center items-center">
        {allSteps}
      </div>
    </section>
  );
};

export default Process;
