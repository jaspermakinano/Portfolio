import { socialLinks } from "../data/portfolioData.jsx";

function Footer() {
  return (
    <footer className="border-t p-6 text-center dark:border-gray-700">
      <ul id="contact" className="flex justify-center gap-4">
        {socialLinks.map(({ id, name, label, url, href }) => (
          <li key={id ?? name ?? label}>
            <a
              href={url ?? href}
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              {name ?? label}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-sm">
        {" "}
        {new Date().getFullYear()} | Jasper Makinano
      </p>
    </footer>
  );
}

export default Footer;
