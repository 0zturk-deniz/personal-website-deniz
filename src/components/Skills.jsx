import iconJS from "../assets/JavaScript-logo.png";
import iconReact from "../assets/React-icon.png";
import iconNode from "../assets/node-icon.png";
import iconVS from "../assets/vscode-icon.png";
import iconRedux from "../assets/redux-icon.png";
import iconFigma from "../assets/figma-icon.png";
import iconCursor from "../assets/cursor-icon.png";
import iconUnity from "../assets/unity-icon.png";
import iconExpo from "../assets/expo-icon.png";
import {
  SiTypescript,
  SiPython,
  SiTailwindcss,
  SiVite,
  SiPandas,
  SiHuggingface,
  SiCplusplus,
  SiArduino,
  SiEspressif,
} from "react-icons/si";
import { TbBrandCSharp, TbBrandReactNative } from "react-icons/tb";
import Container from "./Container";

export default function Skills() {
  return (
    <section data-flow="skills" className="w-full h-max py-20">
      <Container>
        <div className="flex flex-col gap-10 w-full min-w-0">
          <h1 className="font-inter text-4xl sm:text-5xl font-semibold text-[#CBF281]">
            Skills
          </h1>

          <div className="grid w-full min-w-0 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-y-8 gap-x-4 sm:gap-x-6 md:gap-x-8 lg:gap-x-10">
            {[
              { icon: iconJS, label: "JAVASCRIPT" },
              { icon: iconNode, label: "NODE" },
              { icon: iconReact, label: "REACT" },
              { icon: iconVS, label: "VS CODE" },
              { icon: iconRedux, label: "REDUX" },
              { icon: iconFigma, label: "FIGMA" },
              { icon: iconCursor, label: "CURSOR" },
              { icon: iconUnity, label: "UNITY", invertDark: true },
              { icon: iconExpo, label: "EXPO", invertDark: true },
              { Icon: SiCplusplus, color: "#00599C", darkColor: "#659AD2", label: "C++" },
              { Icon: SiArduino, color: "#00878F", label: "ARDUINO" },
              { Icon: SiEspressif, color: "#E7352C", label: "ESP32" },
              { Icon: SiTypescript, color: "#3178C6", label: "TYPESCRIPT" },
              { Icon: TbBrandReactNative, color: "#61DAFB", label: "REACT NATIVE" },
              { Icon: SiPython, color: "#3776AB", label: "PYTHON" },
              { Icon: TbBrandCSharp, color: "#9B4F96", label: "C#" },
              { Icon: SiTailwindcss, color: "#06B6D4", label: "TAILWIND CSS" },
              { Icon: SiVite, color: "#646CFF", label: "VITE" },
              { Icon: SiPandas, color: "#150458", darkColor: "#E70488", label: "PANDAS" },
              { Icon: SiHuggingface, color: "#FFB000", label: "TRANSFORMERS.JS" },
            ].map(({ icon, Icon, color, darkColor, invertDark, label }, index) => (
              <div
                key={index}
                className="flex items-center gap-3 sm:gap-4 w-full min-w-0"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 shrink-0 rounded-lg shadow-xl overflow-hidden bg-white dark:bg-[#252128] flex items-center justify-center">
                  {Icon ? (
                    <Icon
                      aria-label={`${label.toLowerCase()} icon`}
                      role="img"
                      className="w-3/5 h-3/5 text-[var(--icon)] dark:text-[var(--icon-dark)]"
                      style={{
                        "--icon": color,
                        "--icon-dark": darkColor ?? color,
                      }}
                    />
                  ) : (
                    <img
                      src={icon}
                      alt={`${label.toLowerCase()} icon`}
                      className={`w-full h-full object-contain ${
                        invertDark ? "dark:invert" : ""
                      }`}
                    />
                  )}
                </div>
                <p className="font-inter text-sm sm:text-base md:text-lg text-white min-w-0">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
