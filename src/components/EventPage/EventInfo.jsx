import { getImageUrl } from "@/lib/getImageUrl";

import Image from "next/image";
import HeroCTA from "../index/HeroCTA";

const EventInfo = ({ event }) => {
  const formattedDate = new Date(event.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

  const eventStartTime = new Date(event.date).toLocaleTimeString("en-UK", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const doorsOpenTime = new Date(event.doorsOpen).toLocaleTimeString("en-UK", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return (
    <div className="bg-[url(/assets/bg/pattern_bg.jpg)]">
      <div className="max-w-400 mx-auto pt-20 px-10 3xl:px-0">
        <Image
          src={getImageUrl(event.heroAsset.url)}
          height={event.heroAsset.height}
          width={1600}
          alt={event.heroAsset.alt}
          className="hidden md:block w-full h-auto"
        />

        <Image
          src={getImageUrl(event.asset.url)}
          height={event.asset.height}
          width={1600}
          alt={event.asset.alt}
          className="block md:hidden w-full h-auto"
        />

        <div className="flex flex-col md:flex-row gap-5 items-center md:justify-between mt-3">
          <h1 className="text-lg uppercase">
            <span className="text-(--color-brand) normal-case">
              {formattedDate}
            </span>
            <span className="text-gray-500">&nbsp; |&nbsp; </span>
            {event.location}
          </h1>

          <h1 className="text-lg">
            <span className="text-(--color-brand)">{event.category}</span>
            <span className="text-gray-500">&nbsp; |&nbsp; </span>
            {event.ageLimit}
            <span className="text-gray-500">&nbsp; |&nbsp; </span>
            <span className="text-(--color-brand)">{event.price}</span>
          </h1>

          <h1 className="text-lg">
            {doorsOpenTime}
            <span className="text-gray-500">&nbsp; |&nbsp; </span>
            <span className="text-(--color-brand)">{eventStartTime}</span>
          </h1>
        </div>

        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-16 py-16 items-start md:mx-20">
          <div className="max-w-3xl">
            <h1 className="uppercase text-4xl text-center md:text-left md:text-5xl font-extrabold mb-6">
              Description
            </h1>

            <div className="space-y-5">
              {event.content.split("\n\n").map((paragraph, index) => (
                <p key={index} className="text-gray-400 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-12">
            <div>
              <h1 className="uppercase text-4xl text-center md:text-left md:text-5xl font-extrabold mb-6">
                Lineup
              </h1>

              <div className="space-y-3">
                {event.lineup.map((artist, index) => (
                  <p className="text-xl" key={index}>
                    -&nbsp; {artist}
                  </p>
                ))}
              </div>
            </div>

            <div>
              <h1 className="uppercase text-4xl text-center md:text-left md:text-5xl font-extrabold mb-6">
                Program
              </h1>

              <div className="space-y-3">
                {event.schedule.map((item, index) => (
                  <div key={index} className="flex gap-4 text-xl">
                    <p className="font-bold text-(--color-brand)">
                      {item.time}
                    </p>
                    <p>{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center md:justify-start pt-6 scale-120 md:ml-12">
              <HeroCTA text="book table" link={`/reservations/${event.slug}`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventInfo;
