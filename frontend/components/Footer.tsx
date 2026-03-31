export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-10">
      
      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
        
        {/* Company */}
        <div>
          <h2 className="text-lg font-semibold mb-3">
            InfoBharat
          </h2>

          <p className="text-gray-400">
            Internship platform where students learn real skills 
            and build projects for industry.
          </p>
        </div>

        {/* Links */}
        <div>
          <h2 className="text-lg font-semibold mb-3">
            Quick Links
          </h2>

          <ul className="space-y-2 text-gray-400">
            <li>Home</li>
            <li>Internships</li>
            <li>Courses</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-lg font-semibold mb-3">
            Contact
          </h2>

          <p className="text-gray-400">
            Email: info@infobharat.com
          </p>

          <p className="text-gray-400">
            India
          </p>
        </div>

      </div>

      <div className="text-center text-gray-400 py-4 border-t border-gray-700">
        © {new Date().getFullYear()} InfoBharat. All rights reserved.
      </div>

    </footer>
  )
}