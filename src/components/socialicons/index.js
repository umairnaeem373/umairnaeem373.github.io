import React from "react";
import "./style.css";
import { FaGithub, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { socialprofils } from "../../content_option";

const links = [
  { name: "GitHub", url: socialprofils.github, Icon: FaGithub },
  { name: "Facebook", url: socialprofils.facebook, Icon: FaFacebookF },
  { name: "LinkedIn", url: socialprofils.linkedin, Icon: FaLinkedinIn },
];

export const Socialicons = () => {
  return (
    <aside className="stick_follow_icon" aria-label="Social profiles">
      <p>Follow Me</p>
      <ul>
        {links
          .filter(({ url }) => Boolean(url))
          .map(({ name, url, Icon }) => (
            <li key={name}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                title={name}
              >
                <Icon aria-hidden="true" />
              </a>
            </li>
          ))}
      </ul>
    </aside>
  );
};
