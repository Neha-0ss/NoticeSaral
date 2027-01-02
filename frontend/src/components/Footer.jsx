export default function Footer() {
  return (
    <footer className="bg-gray-900 px-6 py-6 text-white">
      <div className="flex flex-col items-center justify-between gap-4 md:flex-row">

        <p className="text-sm">
          © 2027 NoticeSaral. All rights reserved.
        </p>

        <div className="flex gap-5 text-sm">
          <a href="#" className="hover:text-blue-300">
            About Us
          </a>

          <a href="#" className="hover:text-blue-300">
            Contact Us
          </a>

          <a href="#" className="hover:text-blue-300">
            Help
          </a>
        </div>

        <div className="flex gap-3">
          <a
            href="https://github.com/Neha-0ss"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white font-bold text-gray-900 hover:bg-blue-200"
          >
            GH
          </a>

          <a
            href="https://linkedin.com/in/neha-martolia"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white font-bold text-gray-900 hover:bg-blue-200"
          >
            in
          </a>
        </div>

      </div>
    </footer>
  )
}