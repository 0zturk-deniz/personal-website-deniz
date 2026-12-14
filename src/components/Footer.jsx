import { FaEnvelope, FaFilePdf } from "react-icons/fa";
import Container from "./Container";

const MAILTO = "mailto:ddeniz.ozturkk@gmail.com";
const CV_PATH = `${import.meta.env.BASE_URL}cv.pdf`;

export default function Footer({ content }) {
  const iconLinkClass =
    "inline-flex items-center justify-center rounded-full p-4 text-white transition-colors " +
    "hover:bg-white/10 hover:text-[#CBF281] " +
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CBF281]";

  return (
    <>
      <section data-flow="contact" className="font-inter text-center py-20">
        <Container>
          <p className="text-2xl font-light leading-snug text-white/90 max-w-2xl mx-auto">
            {content.desc}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 mt-12">
            <a
              href={MAILTO}
              className={iconLinkClass}
              aria-label={content.emailAria}
            >
              <FaEnvelope className="w-9 h-9 sm:w-10 sm:h-10" aria-hidden />
            </a>
            <a
              href={CV_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className={iconLinkClass}
              aria-label={content.cvAria}
            >
              <FaFilePdf className="w-9 h-9 sm:w-10 sm:h-10" aria-hidden />
            </a>
          </div>
        </Container>
      </section>

      <footer data-flow="bar" className="font-inter text-center py-6 text-sm text-white/80">
        <Container>
          <p>
            ©2026 · Created with VSCode and developed with Cursor, by Deniz
            Öztürk
          </p>
        </Container>
      </footer>
    </>
  );
}
