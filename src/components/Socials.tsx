"use client";

import { RiLinkedinFill, RiGithubFill, RiMailFill } from "react-icons/ri";
import Link from "next/link";

const icons = [
  { path: "https://www.linkedin.com/in/victor-fazekas/", label: "LinkedIn de Victor Fazekas", name: <RiLinkedinFill /> },
  { path: "https://github.com/Legolixx", label: "GitHub de Victor Fazekas", name: <RiGithubFill /> },
  { path: "mailto:victor.fazekas@hotmail.com", label: "E-mail de Victor Fazekas", name: <RiMailFill /> },
];

interface SocialsProps {
  containerStyles?: string;
  iconsStyles?: string;
}

const Socials: React.FC<SocialsProps> = ({ containerStyles, iconsStyles }) => {
  return (
    <div className={`${containerStyles}`}>
      {icons.map((icon) => (
        <Link href={icon.path} key={icon.path} aria-label={icon.label} target={icon.path.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
          <div className={`${iconsStyles}`}>{icon.name}</div>
        </Link>
      ))}
    </div>
  );
};

export default Socials;
