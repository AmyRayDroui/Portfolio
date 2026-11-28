import { useEffect, useRef, useState } from "react";
import { WrapperLarge } from "../wrappers";
import spaceship from "../../images/bg/spaceship_flight_pointy_trail.svg";
import AppTooltip from "../app-tooltip";
import { experienceData } from "../../utils/data";
import { JobData } from "../../lib/interfaces";

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef}>
      <WrapperLarge className="h-screen grid-flow-row items-center content-start gap-y-6 text-left text-light relative lg:overflow-hidden">
        <h2 className="text-2xl md:text-4xl lg:text-6xl font-bold w-max text-primary">
          Experience
        </h2>
        <ul className="list-disc text-sm lg:text-lg ml-10">
          <li className="hidden lg:list-item">
            <p>Hover the logos for more detail</p>
          </li>
          <li>
            <p>Click the logos to company website</p>
          </li>
        </ul>
        <img
          src={spaceship}
          className="absolute -bottom-2 left-0 hidden h-full w-full object-fill lg:block"
          alt="spaceship"
        />
        <div className="lg:absolute top-[120px] -left-[40px] h-full w-5/6">
          {experienceData.map((data: JobData, index) => (
            <Job
              data={data}
              index={index}
              hasEnteredView={hasEnteredView}
              key={data.id}
            />
          ))}
        </div>
      </WrapperLarge>
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .experience-entry { transition: none !important; }
        }
      `}</style>
    </div>
  );
}

function Job({
  data,
  index,
  hasEnteredView,
}: {
  data: JobData;
  index: number;
  hasEnteredView: boolean;
}) {
  const animationOrder = experienceData.length - 1 - index;
  const revealStyle = {
    transitionDelay: hasEnteredView
      ? `${1500 + animationOrder * 1100}ms`
      : "0ms",
  };

  return (
    <>
      <div
        className={`experience-entry lg:absolute ${data.className} transition-all duration-700 motion-reduce:transition-none ${
          hasEnteredView
            ? "translate-y-0 opacity-100"
            : "translate-y-4 opacity-0 pointer-events-none"
        }`}
        style={revealStyle}
        data-tooltip-id={data.dataTooltipId}
      >
        <a href={data.link} target="_blank" rel="noreferrer">
          <img src={data.img.src} alt={data.img.alt} className="h-16"></img>
        </a>
        <h4 className="text-2xl font-bold">{data.name}</h4>
        <p>{data.years}</p>
      </div>
      <div
        className={`experience-entry text-sm relative flex flex-col gap-y-2 lg:hidden mb-8 transition-all duration-700 motion-reduce:transition-none ${
          hasEnteredView
            ? "translate-y-0 opacity-100"
            : "translate-y-4 opacity-0"
        }`}
        style={revealStyle}
      >
        <h3 className="text-2xl font-bold">{data.position}</h3>
        <p className="text-lg">{data.description}</p>
        <div>
          <label>Skills:</label>
          <p className="flex flex-wrap">
            {data.skills.map((skill: string, index: number) => (
              <span>{`${skill} ${
                index !== data.skills.length - 1 ? "," : ""
              }`}</span>
            ))}
          </p>
        </div>
      </div>
      <JobTooltip data={data} />
    </>
  );
}

export function JobTooltip({ data }: { data: JobData }) {
  return (
    <AppTooltip
      id={data.dataTooltipId}
      place={data.place}
      classNameTooltip="z-20 max-w-[400px] !opacity-0 lg:!opacity-100 !drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)] !rounded-lg"
    >
      <>
        <div className="text-sm relative flex flex-col gap-y-2">
          <h3 className="text-2xl font-bold">{data.position}</h3>
          <p className="text-lg">{data.description}</p>
          <div>
            <label>Skills:</label>
            <p className="flex flex-wrap">
              {data.skills.map((skill: string, index: number) => (
                <span>{`${skill} ${
                  index !== data.skills.length - 1 ? "," : ""
                }`}</span>
              ))}
            </p>
          </div>
        </div>
      </>
    </AppTooltip>
  );
}
