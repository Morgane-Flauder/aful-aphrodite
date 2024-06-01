"use client";

import { Avatar, Button, Divider } from "react-daisyui";
import { FiGithub, FiLinkedin } from "rocketicons/fi";

import { Link } from "@/src/navigation";

export default function Footer() {
  return (
    <div className="w-screen">
      <Divider className="m-0 h-fit p-0" />
      <div className="mx-auto max-w-screen-xl p-5 sm:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row">
          <div className="flex md:order-last">
            <Button
              color="ghost"
              className="btn-xs sm:btn-sm"
              tag="a"
              target="_blank"
              href="https://www.linkedin.com/in/morgane-f-055b9541/"
            >
              <FiLinkedin className="sm:icon-base-content-base icon-base-content-sm" />
            </Button>
            <Button
              color="ghost"
              className="btn-xs sm:btn-sm"
              tag="a"
              target="_blank"
              href="https://github.com/Morgane-Flauder"
            >
              <FiGithub className="sm:icon-base-content-base icon-base-content-sm" />
            </Button>
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <Avatar
              src="/assets/images/photo-morgane.jpg"
              shape="circle"
              size={22}
              className="-z-10"
            />
            <div className="prose-sm">
              Done by{" "}
              <Link className="link" href="https://github.com/Morgane-Flauder">
                Morgane Flauder
              </Link>{" "}
              · All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
