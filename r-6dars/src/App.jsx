import React, { useEffect, useState } from "react";
import user from "../src/assets/user.png";

const Marketplace = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((err) => console.error("Xatolik:", err))
      .finally(() => setLoading(false));
  }, []);

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-r from-[#984D38] to-[#181E41] text-white">

      <header className="flex justify-between items-center px-8 py-4 border-b border-gray-700">
        <h1 className="text-2xl font-bold text-purple-400">Logo</h1>
        <input type="text" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-1/3 bg-[#2b2a3a]/60 text-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-purple-500 transition" />

        <div className="flex items-center gap-6">
          <span className="text-2xl">🔔</span>
          <button className="bg-[#2b2a3a]/60 px-5 py-2 rounded-md text-gray-300 border border-white">
            Wallet
          </button>
          <img src={user} alt="User" className="w-10 h-10 rounded-full border border-purple-500" />
        </div>
      </header>

      <div className="flex flex-col md:flex-row gap-6 px-8 py-8">

        <aside className="w-full md:w-1/4 bg-[#2b2a3a]/60 p-6 rounded-2xl shadow-lg">
          <h2 className="text-lg font-semibold mb-4">Filters</h2>
          {["Status", "Price", "Collections", "Chains", "Categories"].map(
            (item) => (
              <p key={item} className="cursor-pointer mt-5">
                {item}
              </p>
            )
          )}
        </aside>

        <main className="flex-1">
          <div className="flex justify-between mb-6">
            <p>{filtered.length} items</p>
            <div className="flex gap-4">
              {["All items", "Sort By"].map((opt) => (
                <select key={opt} className="bg-[#2b2a3a]/60 p-2 rounded-md text-gray-300 border border-white cursor-pointer" >
                  <option>{opt}</option>
                </select>
              ))}
            </div>
          </div>

          {loading ? (
            <p className="text-center py-20 text-gray-300">Yuklanmoqda...</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((p) => (
                <div key={p.id} className="bg-[#2b2a3a]/60 rounded-2xl shadow-lg overflow-hidden hover:scale-[1.02] transition-transform" >
                  <img src={p.thumbnail} alt={p.title} className="w-full h-48 object-cover"/>
                  <div className="p-4">
                    <p className="text-sm text-gray-400">
                      Category: {p.category}
                    </p>
                    <h3 className="text-lg font-semibold truncate">
                      {p.title}
                    </h3>
                    <p className="text-gray-400 text-sm">
                      Rating: {p.rating}
                    </p>
                    <p className="text-purple-400 font-bold mt-1">
                      ${p.price}
                    </p>
                    <button className="w-full bg-gradient-to-r from-purple-600 cursor-pointer to-pink-500 mt-3 py-2 rounded-lg hover:opacity-90 transition">
                      Buy Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      <footer className="bg-gradient-to-r from-[#984D38] to-[#181E41] text-gray-300 py-12 px-8 md:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <h1 className="text-xl font-bold text-purple-500 mb-4">LOGO</h1>
            <p className="text-sm leading-relaxed text-gray-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br />
              Scelerisque donec non pellentesque ut.
            </p>
          </div>

          {[
            {
              title: "About",
              items: ["Product", "Resource", "Term & Condition", "FAQ"],
            },
            {
              title: "Company",
              items: ["Our Team", "Partner With Us", "Privacy & Policy", "Features"],
            },
          ].map((section) => (
            <div key={section.title}>
              <h2 className="text-lg font-semibold mb-4 text-white">
                {section.title}
              </h2>
              <ul className="space-y-2 text-sm text-gray-400">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="text-lg font-semibold mb-4 text-white">Contact</h2>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>+012 3456789</li>
              <li>adorableprogrammer@gmail.com</li>
            </ul>
            <div className="flex items-center gap-4 mt-4 text-gray-400 text-xl">
              {["youtube", "discord", "instagram"].map((icon) => (
                <a key={icon} href="#" className="hover:text-white transition-colors">
                  <i className={`fab fa-${icon}`}></i>
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Marketplace;
