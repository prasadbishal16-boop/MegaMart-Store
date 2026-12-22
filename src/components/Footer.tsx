import Link from "next/link";

export function Footer() {
  const links = {
    "About Us": ["Contact Us", "Careers", "Press", "MegaMart Stories"],
    "Help": ["Payments", "Shipping", "Cancellation & Returns", "FAQ"],
    "Policy": ["Privacy Policy", "Terms of Use", "Sitemap"],
    "Social": ["Facebook", "Twitter", "Instagram", "YouTube"],
  };

  return (
    <footer className="bg-flipkart-dark text-white pt-12 pb-6 mt-12">
      <div className="max-w-[1600px] mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider text-flipkart-yellow">{title}</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                {items.map(item => (
                  <li key={item}><Link href="#" className="hover:text-flipkart-yellow transition">{item}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">© 2026 MegaMart Store. All Rights Reserved.</p>
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <span>Made in India 🇮🇳</span>
          </div>
        </div>
      </div>
    </footer>
  );
}