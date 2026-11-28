import newsExplorer from "../images/projects/news-explorer-longer.png";
import aroundUs from "../images/projects/around-us-longer.png";
import familyProtection from "../images/projects/family-protection-longer.png";
import marisLogo from "../images/maris.svg";
import { cardData, JobData } from "../lib/interfaces";

const cardsData: cardData[] = [
  {
    image: newsExplorer,
    title: "News Explorer",
    description:
      "News Explorer allows you to search for up to date news that interests you and save them on your own personal account.",
    skills:
      "The Frontend uses React and the API is managed by Express with MongoDB",
    link: "https://www.amyray-newsexplorer.com/",
    githubLink: "https://github.com/AmyRayDroui/news-explorer-frontend",
  },
  {
    image: aroundUs,
    title: "Around The US",
    description:
      "Around The US gives you the opportunity to share your beautiful photos and rate others photo too",
    skills:
      "The Frontend uses React and the API is managed by Express with MongoDB",
    link: "https://www.amy-aroundus.com/",
    githubLink: "https://github.com/AmyRayDroui/react-around-api-full",
  },
  {
    image: familyProtection,
    title: "Family Protection",
    description:
      "Family Protection is an example of a small business website with contact us form and about us sections. It utilizes different locals.",
    skills: "The Frontend uses Next.js connected to DatoCMS via Graphql",
    link: "https://family-protection.herokuapp.com/",
    githubLink: "https://github.com/AmyRayDroui/family-protection",
  },
];

const experienceData: JobData[] = [
  {
    name: "Maris Data",
    years: "2023-current",
    position: "Fullstack Lead Application Developer",
    description:
      "Led the development of high demanding, high value websites, with complex maps, custom graphs, and UTM tracking used by major political entities",
    skills: [
      "NestJS",
      "Next.js",
      "AWS",
      "GQL",
      "Python",
      "MongoDB",
      "RabbitMQ",
    ],
    img: {
      src: marisLogo,
      alt: "Maris Logo",
    },
    className: "top-[50px] right-[60px] xl:right-[130px]",
    id: "maris",
    dataTooltipId: "maris-tooltip",
    place: "top",
    link: "https://marisdata.com/",
  },
  {
    name: "One Zero",
    position: "Fullstack web developer",
    description:
      "Developed and maintained multiple websites, for many clients, simultaneously",
    skills: [
      "Next.js",
      "Typescript",
      "Cypress",
      "MongoDB",
      "Tailwind CSS",
      "DatoCMS",
    ],
    years: "2022-2023",
    img: {
      src: "https://onezero.co.il/images/og-image.png",
      alt: "OneZero logo",
    },
    className: "top-[230px] right-[370px] xl:right-[510px]",
    id: "onezero",
    dataTooltipId: "onezero-tooltip",
    link: "https://onezero.co.il/",
  },
  {
    name: "Vayyar",
    years: "2021-2022",
    position: "Fullstack web developer and Data Analyst",
    description:
      "Realized a real-time analytics dashboard website using WebSockets and connections to BigQuery",
    skills: ["Python", "Pandas", "SQL", "Node.js", "Plotly"],
    img: {
      src: "https://vayyar.com/wp-content/uploads/2022/08/vayyar-logo.png",
      alt: "Vayyar Logo",
    },
    className: "top-[420px] xl:top-[400px] right-[610px] xl:right-[710px]",
    id: "vayyar",
    dataTooltipId: "vayyar-tooltip",
    link: "https://vayyar.com/",
  },
];

export { cardsData, experienceData };
