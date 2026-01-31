// components/storefront/Layout/Footer.tsx
import { 
  Facebook, Twitter, Instagram, Youtube, 
  Shield, Truck, RefreshCw, CreditCard,
  MapPin, Phone, Mail, Wrench, Car
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      {/* Trust Section - Updated for auto parts */}
      <div className="bg-gray-800 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex flex-col items-center text-center">
              <Truck className="w-10 h-10 text-blue-400 mb-2" />
              <h3 className="font-bold mb-1">Nationwide Delivery</h3>
              <p className="text-sm text-gray-300">Fast delivery across South Africa</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <RefreshCw className="w-10 h-10 text-green-400 mb-2" />
              <h3 className="font-bold mb-1">Quality Guaranteed</h3>
              <p className="text-sm text-gray-300">All parts tested & verified</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Shield className="w-10 h-10 text-yellow-400 mb-2" />
              <h3 className="font-bold mb-1">Trusted by Mechanics</h3>
              <p className="text-sm text-gray-300">Professional grade parts</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Wrench className="w-10 h-10 text-purple-400 mb-2" />
              <h3 className="font-bold mb-1">Same Day Collection</h3>
              <p className="text-sm text-gray-300">Available at our branches</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#ff751f] rounded flex items-center justify-center">
                <Image src="/logo.png" width={100} height={100} className="text-white" alt="Logo" />
              </div>
              <h2 className="text-2xl font-bold">Macshap</h2>
            </div>
            <p className="text-gray-300 mb-4">
              South Africa&apos;s trusted auto parts partner. Quality parts for all vehicle makes and models, 
              trusted by mechanics and drivers nationwide.
            </p>
            
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-gray-300">
                <Phone className="w-4 h-4" />
                <span>Customer Support: <strong>010 023 4386</strong></span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Mail className="w-4 h-4" />
                <span>sales@macshap.com</span>
              </div>
            </div>
            
            <div className="flex gap-4">
              <a href="#" className="hover:text-blue-400"><Facebook className="w-6 h-6" /></a>
              <a href="#" className="hover:text-blue-400"><Twitter className="w-6 h-6" /></a>
              <a href="#" className="hover:text-pink-400"><Instagram className="w-6 h-6" /></a>
              <a href="#" className="hover:text-red-400"><Youtube className="w-6 h-6" /></a>
            </div>
          </div>

          {/* Shop Categories */}
          <div>
            <h3 className="text-lg font-bold mb-4">Parts Categories</h3>
            <ul className="space-y-2">
              <li><Link href="/engine-drivetrain" className="text-gray-300 hover:text-white">Engine & Drivetrain</Link></li>
              <li><Link href="/brakes-wheel" className="text-gray-300 hover:text-white">Brakes & Wheel</Link></li>
              <li><Link href="/suspension-steering" className="text-gray-300 hover:text-white">Suspension & Steering</Link></li>
              <li><Link href="/electrical" className="text-gray-300 hover:text-white">Electrical & Electronics</Link></li>
              <li><Link href="/body-interior" className="text-gray-300 hover:text-white">Body & Interior</Link></li>
            </ul>
          </div>

          {/* Help & Support */}
          <div>
            <h3 className="text-lg font-bold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><Link href="/fitment-centers" className="text-gray-300 hover:text-white">Find a Fitment Center</Link></li>
              <li><Link href="/technical-support" className="text-gray-300 hover:text-white">Technical Support</Link></li>
              <li><Link href="/warranty" className="text-gray-300 hover:text-white">Warranty Information</Link></li>
              <li><Link href="/returns-warranty" className="text-gray-300 hover:text-white">Returns & Warranty</Link></li>
              <li><Link href="/installation-guides" className="text-gray-300 hover:text-white">Installation Guides</Link></li>
            </ul>
          </div>

          {/* About & Branches */}
          <div>
            <h3 className="text-lg font-bold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-gray-300 hover:text-white">About Macshap</Link></li>
              <li><Link href="/branches" className="text-gray-300 hover:text-white">Our Branches</Link></li>
              <li><Link href="/quality-guarantee" className="text-gray-300 hover:text-white">Quality Guarantee</Link></li>
              <li><Link href="/terms" className="text-gray-300 hover:text-white">Terms & Conditions</Link></li>
              <li><Link href="/privacy" className="text-gray-300 hover:text-white">Privacy Policy</Link></li>
            </ul>
            
            {/* Branch Info - From testimonials */}
            <div className="mt-4 pt-4 border-t border-gray-700">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-300">Branch</p>
                  <p className="text-sm font-medium">51 Van Riebeeck Ave • Edenvale • East Rand</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="max-w-md">
            <h3 className="text-lg font-bold mb-2">Subscribe for Promotions</h3>
            <p className="text-gray-300 mb-4">Get exclusive deals on auto parts and save big!</p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="px-6 py-2 bg-[#ff751f] rounded-lg font-medium hover:bg-green-500"
              >
                Subscribe
              </button>
            </form>
            <p className="text-xs text-gray-400 mt-2">
              * Free delivery on orders over R1000 (Engines & Gearboxes excluded)
            </p>
          </div>
        </div>

                {/* Payment Methods */}
<div className="mt-8 pt-8 border-t border-gray-800">
  <h4 className="text-sm font-medium mb-4 text-white">Secure Payment Methods</h4>
  <div className="flex flex-wrap gap-4 items-center">
    
    {/* Generic Credit Card Icon */}
    <div className="w-12 h-8 bg-gray-800 rounded flex items-center justify-center border border-gray-700">
      <CreditCard className="w-5 h-5 text-gray-300" aria-hidden="true" />
    </div>

    {/* Brand Logos styled to match */}
    <div className="w-12 h-8 bg-gray-800 rounded flex items-center justify-center border border-gray-700">
      <span className="text-[10px] font-bold text-gray-300 tracking-tighter">VISA</span>
    </div>

    <div className="w-12 h-8 bg-gray-800 rounded flex items-center justify-center border border-gray-700">
      <span className="text-[10px] font-bold text-gray-300 tracking-tighter">MC</span>
    </div>

    <div className="w-12 h-8 bg-gray-800 rounded flex items-center justify-center border border-gray-700">
      <span className="text-[10px] font-bold text-gray-300 tracking-tighter">AMEX</span>
    </div>

    {/* Regional Methods */}
    <div className="w-16 h-8 bg-gray-800 rounded flex items-center justify-center border border-gray-700">
      <span className="text-[10px] font-bold text-gray-300">PayFast</span>
    </div>

    <div className="w-12 h-8 bg-gray-800 rounded flex items-center justify-center border border-gray-700">
      <span className="text-[10px] font-bold text-gray-300">EFT</span>
    </div>

    <div className="w-16 h-8 bg-gray-800 rounded flex items-center justify-center border border-gray-700">
      <span className="text-[10px] font-bold text-gray-300">CASH</span>
    </div>




          
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-950 py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Macshap Auto Parts. All rights reserved.
            </p>
            <div className="flex gap-6 mt-2 md:mt-0">
              <p className="text-gray-400 text-sm">
                Trusted by Mechanics. Chosen by Drivers.
              </p>
              <p className="text-gray-400 text-sm">
                Prices are inclusive of VAT. E&OE.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}