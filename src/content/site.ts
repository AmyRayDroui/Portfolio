/**
 * Links, images and icons for the site. All visible text lives in messages/en.json.
 * Keys here (like "newsExplorer" or "react") match the keys in the messages file.
 */
import type { StaticImageData } from "next/image";
import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import {
  CalendarCheckIcon,
  UsersThreeIcon,
  WrenchIcon,
  TranslateIcon,
  StackIcon,
  MapTrifoldIcon,
  ShieldCheckIcon,
  FlowArrowIcon,
  PlugsConnectedIcon,
  RobotIcon,
  CompassToolIcon,
  GitPullRequestIcon,
  RocketLaunchIcon,
  GraduationCapIcon,
  ChalkboardTeacherIcon,
} from "@phosphor-icons/react/ssr";
import {
  AmazonLogoIcon,
  OpenAiLogoIcon,
  MaskHappyIcon,
  InfinityIcon,
} from "@phosphor-icons/react/ssr";
import {
  type SimpleIcon,
  siJavascript,
  siTypescript,
  siReact,
  siNextdotjs,
  siRedux,
  siTailwindcss,
  siNodedotjs,
  siNestjs,
  siGraphql,
  siPostgresql,
  siMongodb,
  siRedis,
  siAuth0,
  siClerk,
  siDocker,
  siKubernetes,
  siRabbitmq,
  siApachekafka,
  siGooglecloud,
  siGithubactions,
  siEslint,
  siMapbox,
  siD3,
  siPython,
  siPandas,
  siNumpy,
  siGoogleanalytics,
  siClaude,
  siFigma,
  siJira,
  siCplusplus,
} from "simple-icons";

import type messages from "../../messages/en.json";

import newsExplorer from "@/assets/news-explorer.jpg";
import aroundUs from "@/assets/around-us.jpg";
import familyProtection from "@/assets/family-protection.jpg";

type M = typeof messages;

export const contact = {
  email: "amyraydroui@gmail.com",
  phoneDisplay: "+972 54 570 4954",
  phoneHref: "tel:+972545704954",
  linkedin: "https://www.linkedin.com/in/amy-ray-droui-webdeveloper/",
  github: "https://github.com/AmyRayDroui",
  cvFile: "Amy-Ray-Droui-CV.pdf",
  timeZone: "Asia/Jerusalem",
};

export const mailtoWithSubject = (subject: string) =>
  `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;

/** Section numbers, shown next to each section label and in the mobile menu. */
export const sectionNumbers = {
  about: "01",
  strengths: "02",
  projects: "03",
  experience: "04",
  stack: "05",
  faq: "06",
  contact: "07",
} as const;

export const statIcons: Record<keyof M["about"]["stats"], PhosphorIcon> = {
  years: CalendarCheckIcon,
  teams: UsersThreeIcon,
  tools: WrenchIcon,
  languages: TranslateIcon,
};

export const strengthIcons: Record<
  keyof M["strengths"]["items"],
  PhosphorIcon
> = {
  ownership: StackIcon,
  maps: MapTrifoldIcon,
  launches: ShieldCheckIcon,
  quality: FlowArrowIcon,
  integrations: PlugsConnectedIcon,
  ai: RobotIcon,
};

export const stepIcons: Record<keyof M["process"]["steps"], PhosphorIcon> = {
  plan: CompassToolIcon,
  build: GitPullRequestIcon,
  ship: RocketLaunchIcon,
};

export const extraIcons: Record<keyof M["experience"]["extras"], PhosphorIcon> =
  {
    education: GraduationCapIcon,
    teaching: ChalkboardTeacherIcon,
  };

export const projectLinks: Record<
  keyof M["projects"]["items"],
  { url: string; code: string; image: StaticImageData }
> = {
  newsExplorer: {
    url: "https://news.amyraydroui.com/",
    code: "https://github.com/AmyRayDroui/news-explorer-frontend",
    image: newsExplorer,
  },
  aroundUs: {
    url: "https://around.amyraydroui.com/",
    code: "https://github.com/AmyRayDroui/react-around-api-full",
    image: aroundUs,
  },
  familyProtection: {
    url: "https://family.amyraydroui.com/",
    code: "https://github.com/AmyRayDroui/family-protection",
    image: familyProtection,
  },
};

export const jobLinks: Record<
  keyof M["experience"]["jobs"],
  { companyUrl: string; current?: boolean }
> = {
  maris: { companyUrl: "https://marisdata.com/", current: true },
  oneZero: { companyUrl: "https://onezero.co.il/" },
  vayyar: { companyUrl: "https://vayyar.com/" },
};

type ToolKey = {
  [G in keyof M["stack"]["groups"]]: keyof M["stack"]["groups"][G]["tools"];
}[keyof M["stack"]["groups"]];

type ToolIcon = { simple: SimpleIcon } | { phosphor: PhosphorIcon };

/** Filled monochrome logos next to each tool, from Simple Icons.
 *  Phosphor's filled logos stand in where Simple Icons has none. */
export const toolIcons: Record<ToolKey, ToolIcon> = {
  javascript: { simple: siJavascript },
  typescript: { simple: siTypescript },
  react: { simple: siReact },
  nextjs: { simple: siNextdotjs },
  redux: { simple: siRedux },
  tailwind: { simple: siTailwindcss },
  nodejs: { simple: siNodedotjs },
  nestjs: { simple: siNestjs },
  graphql: { simple: siGraphql },
  postgresql: { simple: siPostgresql },
  mongodb: { simple: siMongodb },
  redis: { simple: siRedis },
  auth0: { simple: siAuth0 },
  clerk: { simple: siClerk },
  rabbitmq: { simple: siRabbitmq },
  kafka: { simple: siApachekafka },
  aws: { phosphor: AmazonLogoIcon },
  gcp: { simple: siGooglecloud },
  docker: { simple: siDocker },
  kubernetes: { simple: siKubernetes },
  cicd: { phosphor: InfinityIcon },
  githubActions: { simple: siGithubactions },
  playwright: { phosphor: MaskHappyIcon },
  eslint: { simple: siEslint },
  mapbox: { simple: siMapbox },
  d3: { simple: siD3 },
  python: { simple: siPython },
  pandas: { simple: siPandas },
  numpy: { simple: siNumpy },
  utm: { simple: siGoogleanalytics },
  claude: { simple: siClaude },
  codex: { phosphor: OpenAiLogoIcon },
  figma: { simple: siFigma },
  jira: { simple: siJira },
  cpp: { simple: siCplusplus },
};

/** Object.keys with the key type kept, for walking message groups in order. */
export const keysOf = <T extends object>(obj: T) =>
  Object.keys(obj) as Array<keyof T & string>;
