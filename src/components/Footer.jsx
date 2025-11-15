import React from 'react'

const Footer = () => {
  return (
    <div>
      {/* Footer */}
      <footer className="mt-16 bg-gray-900 text-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h6 className="font-semibold">Guru Nanak Marble &amp; Granites</h6>
            <p className="mt-2 text-sm text-gray-400">Supply | Fabrication | Installation</p>
          </div>
          <div>
            <h6 className="font-semibold">Products</h6>
            <ul className="mt-2 space-y-2 text-sm text-gray-300">
              <li>Italian Marble</li>
              <li>Indian Marble</li>
              <li>Granite</li>
              <li>Engineered Stone</li>
            </ul>
          </div>
          <div>
            <h6 className="font-semibold">Contact</h6>
            <p className="mt-2 text-sm text-gray-400">Phone: +91 98109 66540</p>
            <p className="text-sm text-gray-400">Email: rajantakkar83@gmail.com</p>
            <p className="text-sm text-gray-400">Address: A, 34/2, Saur Urja Marg, Sahibabad Industrial Area Site 4, Sahibabad, Ghaziabad, Uttar Pradesh 201001</p>
          </div>
        </div>
        <div className="border-t border-gray-800 text-center py-4 text-xs text-gray-500">© {new Date().getFullYear()} Guru Nanak Marble &amp; Granites</div>
      </footer>
    </div>
  )
}

export default Footer