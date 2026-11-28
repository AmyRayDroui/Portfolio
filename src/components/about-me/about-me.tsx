import { WrapperLarge } from "../wrappers";
import profilePic from "../../images/Amy.jpg";

export default function AboutMe() {
  return (
    <>
      <WrapperLarge className="grid-rev-rows-1fr-auto lg:grid-cols-auto-1fr gap-x-8 h-full min-h-[60vh] text-left text-light pb-16 max-h-screen py-28">
        <img
          src={profilePic}
          alt="Amy Ray Droui"
          className="rounded-full object-contain self-center justify-self-center max-h-[40vw] lg:max-h-[300px] lg:min-h-[150px] lg:min-w-[150px] "
        />
        <div className="grid grid-flow-rows lg:gap-y-8 h-full">
          <h2 className="text-primary font-bold text-2xl md:text-4xl lg:text-6xl self-end mb-7">
            About Me
          </h2>
          <div className="text-lg lg:text-2xl h-min flex flex-col">
            <p>Hi, I'm a web developer from Haifa, Israel.</p>
            <p>
              I have 5 years of experience working in this field as a fullstack
              developer.
            </p>
            <p>
              I can work well in a team and on my own, both in office and
              remotely.
            </p>
            <p>
              I consider myself a curious person, I always seek to learn new
              things.
            </p>
            <a
              href="https://drive.google.com/file/d/1Q3B7ORFV4_AblPYAhDAoUWWRYxlCDnKY/view?usp=sharing"
              target="_blank"
              type="application/pdf"
              rel="noreferrer"
              media="print"
              className="mt-6 text-md lg:text-2xl w-max font-semibold"
            >
              ➞ link to CV
            </a>
          </div>
        </div>
      </WrapperLarge>
    </>
  );
}
