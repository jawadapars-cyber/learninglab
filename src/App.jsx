import { useEffect, useRef, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { FaFacebookF, FaYoutube, FaInstagram, FaTiktok } from "react-icons/fa";

const PRODUCTS = [
  {
    id: 1,
    title: "Bangla 1st-(কবিতা)",
    price: 80,
    image: "Bangla1st-poddo.png",
    preimge: "poddo-preview.png",
    demo: "https://drive.google.com/file/d/DEMO_PDF_ID_1/view",
    description: "বাংলা ১ম পত্রের সিলেবাসে অন্তর্ভুক্ত সবগুলো কবিতা অন্তর্ভুক্ত।",
    metadec: "বইটিতে প্রতিটি লাইনের পূর্ণাঙ্গ ব্যাখ্যা সহকারে সাজানো হয়েছে। আছে কবি রচনাবলী মনে রাখার সহজ টেকনিক যা এমসিকিউ প্রশ্নোত্তরের জন্য অত্যন্ত কার্যকরী"
  },
  {
    id: 2,
    title: "Communication system & Networking- (ICT chapter-2)",
    price: 30,
    image: "networking.png",
    preimge: "networking-preview.png",
    demo: "https://drive.google.com/file/d/1SuzwKc9IGRkAtbPuCNbF4s2R0PaWt4va/view?usp=sharing",
    description: "Focused revision material for quick exam preparation."
  },
  {
    id: 3,
    title: "Number System & Digital Device- (ICT chapter-3)",
    price: 20,
    image: "numbur-system.png",
    preimge: "numbursystem-preview.png",
    demo: "https://drive.google.com/file/d/1pWCU9L_F_74ya4kzXsd2pxXFb3lnn7da/view?usp=sharing",
    description: "Advanced concepts with solved problems and tips."
  },
  {
    id: 4,
    title: "Web design & HTML- (ICT chapter-4)",
    price: 75,
    image: "html.png",
    preimge: "html-preview.png",
    demo: "https://drive.google.com/file/d/DEMO_PDF_ID_3/view",
    description: "Advanced concepts with solved problems and tips."
  },
  {
    id: 5,
    title: "রক্ত ও রক্ত সঞ্চালন- (Bio1st chapter-3)",
    price: 15,
    image: "rokto.png",
    preimge: "rokto-preview.png",
    demo: "https://drive.google.com/file/d/DEMO_PDF_ID_3/view",
    description: "Advanced concepts with solved problems and tips."
  },
  {
    id: 6,
    title: "অণুজীব- (Bio1st chapter-2)",
    price: 15,
    image: "onujib.png",
    preimge: "onujib-preview.png",
    demo: "https://drive.google.com/file/d/DEMO_PDF_ID_3/view",
    description: "Advanced concepts with solved problems and tips."
  },
  {
    id: 7,
    title: "তাপগতিবিদ্যা- (Physics2nd Chapter-2)",
    price: 25,
    image: "tapbidda.png",
    preimge: "tapbidda-preview.png",
    demo: "https://drive.google.com/file/d/DEMO_PDF_ID_3/view",
    description: "Advanced concepts with solved problems and tips."
  },
  {
    id: 8,
    title: "গুণগত রসায়ন- (Chemistry1st chapter-2)",
    price: 15,
    image: "gungoto.png",
    preimge: "gungoto-preview.png",
    demo: "https://drive.google.com/file/d/DEMO_PDF_ID_3/view",
    description: "Advanced concepts with solved problems and tips."
  },
  {
    id: 9,
    title: "অন্তরীকরন (Hmath1st chapter-7)",
    price: 25,
    image: "differentiation.png",
    preimge: "differentiation-preview.png",
    demo: "https://drive.google.com/file/d/DEMO_PDF_ID_3/view",
    description: "Advanced concepts with solved problems and tips."
  },
  {
    id: 10,
    title: "All Notes",
    price: 230,
    image: "allnotes.png",
    demo: "https://drive.google.com/file/d/DEMO_PDF_ID_3/view",
    description: "সবগুলো নোট একসাথে অর্ডার করলেই পাচ্ছো 50TK ডিস্কাউন্ট!!🥳🥳",
    metadec: "এখানে পাচ্ছো পদার্থবিজ্ঞান, জীববিজ্ঞান, রসায়ন, আইসিটি ও বাংলা সব একসাথে"
  },
];

export default function App() {
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [orderInfo, setOrderInfo] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const lastWarnRef = useRef(0);
 
  const navLinks = [
    { name: "HSC প্রস্তুতি", href: "#" },
    { name: "ভর্তি প্রস্তুতি", href: "#" },
    { name: "৬ষ্ঠ -১০ম শ্রেণি", href: "#" },
    { name: "ই-বুক", href: "#" },
    { name: "স্টেশনারী", href: "#" },
  ];

  useEffect(() => {
    const warnUser = () => {
      const now = Date.now();
      if (now - lastWarnRef.current < 1500) return;
      lastWarnRef.current = now;
      toast("Devtool is disabled for security reason", {
        duration: 2000,
        icon: "🛡️",
      });
    };

    const onContextMenu = (e) => {
      e.preventDefault();
      warnUser();
    };

    const onKeyDown = (e) => {
      const key = e.key?.toLowerCase();
      const isMac = navigator.platform.toLowerCase().includes("mac");
      const ctrlOrCmd = isMac ? e.metaKey : e.ctrlKey;
      const isDevToolsShortcut =
        e.key === "F12" ||
        (ctrlOrCmd && e.shiftKey && ["i", "j", "c"].includes(key)) ||
        (ctrlOrCmd && key === "u");

      if (isDevToolsShortcut) {
        e.preventDefault();
        warnUser();
      }
    };

    window.addEventListener("contextmenu", onContextMenu);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("contextmenu", onContextMenu);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);


  const openCheckout = (product) => {
    setSelectedProduct(product);
    setCheckoutOpen(true);
    setPreviewOpen(false);
  };

  const openPreview = (product) => {
    setSelectedProduct(product);
    setPreviewOpen(true);
  };

  /* ---------------- STEP 1: ORDER SUBMIT ---------------- */

  const submitOrder = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const orderId = "ORD-" + Date.now();

    const formData = {
      orderId,
      name: e.target.name.value,
      phone: e.target.phone.value,
      email: e.target.email.value,
      address: e.target.address.value,
      college: e.target.college.value,
      product: selectedProduct.title,
      price: selectedProduct.price,
      paymentStatus: "Pending",
      date: new Date().toLocaleString(),
    };

    try {
      await fetch("https://script.google.com/macros/s/AKfycbwGyv7m7iwVPh7cl9Tt85-2ER8uIdTirIdFzGa5xqSGnFFPwgppuxJJFQYdcqTEI8iJ/exec", {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify({ type: "ORDER", data: formData }),
        type: "ORDER",
    data: formData
      });

      setOrderInfo(formData);
      setCheckoutOpen(false);
      setPaymentOpen(true);

      toast.success("✅ Order placed! Now complete payment.");

    } catch {
      toast.error("❌ Order submission failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ---------------- STEP 2: PAYMENT SUBMIT ---------------- */

  const submitPayment = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const paymentData = {
      orderId: orderInfo.orderId,
      bkashNumber: e.target.bkashNumber.value,
      reference: e.target.reference.value,
    };

    try {
      await fetch("https://script.google.com/macros/s/AKfycbwGyv7m7iwVPh7cl9Tt85-2ER8uIdTirIdFzGa5xqSGnFFPwgppuxJJFQYdcqTEI8iJ/exec", {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify({ type: "PAYMENT", data: paymentData }),
        type: "PAYMENT",
    data: paymentData
      });

      toast.success("🎉 Payment info submitted successfully!");
      setPaymentOpen(false);

    } catch {
      toast.error("⚠️ Payment submission failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-gray-50">
      <Toaster position="top-right" reverseOrder={false} />
      
      {/* --- Header --- */}
      <header className="w-full bg-white border-b border-gray-100 shadow-sm fixed top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo Section */}
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="relative">
                {/* Graduation Cap Icon */}
                
                <div className="flex flex-col leading-none">
                  <span className="text-2xl font-bold tracking-tighter text-gray-800 flex items-center">
                    LEA<span className="text-sky-500 mx-0.5">RN</span>ING LAB
                  </span>
                  <span className="text-[10px] tracking-[0.3em] font-semibold text-gray-500 uppercase">
                    Learning the future
                  </span>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8 font-anek">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-700 hover:text-indigo-600 font-medium transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Action Button (Desktop) */}
            <div className="hidden md:block">
              <button className="bg-[#0f172a] text-white px-6 py-2.5 rounded-md font-medium hover:bg-gray-800 transition-all">
                All Books
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsNavOpen(!isNavOpen)}
                className="text-gray-700 hover:text-indigo-600 focus:outline-none"
              >
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isNavOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isNavOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-6 space-y-1 shadow-lg">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-md"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 px-3">
              <button className="w-full bg-[#0f172a] text-white px-6 py-3 rounded-md font-medium">
                All Books
              </button>
            </div>
          </div>
        )}
      </header>


      {/* --- Banner --- */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Ace Your Exam with Our<br/> <span className="text-yellow-300">SMART NOTES</span>
            </h2>
            <p className="text-lg md:text-xl opacity-90 leading-relaxed font-anek">
              পরীক্ষার আগের রাতে রিভিশনের টেনশন?? অথবা এতদিন তো কিছুই পড়া হয়নাই অল্প সময়ে কোথা থেকে শুরু করবে বুঝতে পারছো না? 
              <br/><span className="text-yellow-300 font-extrabold">সব দুশ্চিন্তা বাদ দিয়ে গুছানো প্রস্তুতি নাও স্মার্ট নোটস এর সাথে...</span>
            </p>
            <button onClick={() => document.getElementById('products').scrollIntoView({ behavior: 'smooth'})} className="bg-white text-indigo-700 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-gray-100 transition transform hover:scale-105">
              Browse Books
            </button>
          </div>
          <div className="flex justify-center md:justify-end">
            <img src="hero2.png" alt="Study Banner" className="rounded-2xl shadow-2xl border-4 border-white/20" />
          </div>
        </div>
      </section>

      {/* --- Products --- */}
      <section id="products" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900">Featured E-Books</h3>
            <p className="text-gray-500 mt-2">Select a book to preview or purchase instantly</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {PRODUCTS.map((product) => (
              <div key={product.id} className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all border border-gray-100 flex flex-col overflow-hidden">
                <div onClick={() => openPreview(product)} className="h-48 cursor-pointer bg-gray-200">
                  <img src={product.image} alt={product.title} className="w-full h-full object-cover" onError={(e) => e.target.src = "https://placehold.co/300x400?text=No+Image"} />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{product.title}</h4>
                  <p className="text-sm text-gray-600 mb-4 flex-1 line-clamp-2">{product.description}</p>
                  <p className="text-2xl font-bold text-indigo-600 mb-4">৳{product.price}</p>
                  <div className="flex gap-3">
                    <button onClick={() => openCheckout(product)} className="flex-1 bg-sky-600 hover:bg-indigo-600 text-white py-2.5 rounded-xl font-medium transition-colors">Buy Now</button>
                    <a href={product.demo} target="_blank" rel="noreferrer" className="flex-1 border border-gray-300 hover:bg-amber-400 text-gray-700 hover:text-white py-2.5 rounded-xl text-center font-anek transition-colors">একটু পড়ে দেখো</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-gray-800 text-gray-200 pt-8 pb-5">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
        
        {/* Contact Section */}
        <div className="space-y-1">
          <h3 className="text-lg font-semibold mb-4 font-anek space-y-2">যোগাযোগ</h3>
          <p className="font-anek">📞 01332552505</p>
          <p className="font-anek">✉️ support@learninglab.com</p>
          <p className="font-anek">🏠 Gazipura-27, Tongi, Gazipur </p>
          <p className="font-anek">📝 Trade License: TRAD/DNCC/--</p>
        </div>

        {/* Important Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 font-anek">গুরুত্বপূর্ণ লিংক</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white font-anek">টার্মস এন্ড কন্ডিশনস</a></li>
            <li><a href="#" className="hover:text-white font-anek">আমাদের সম্পর্কে</a></li>
            <li><a href="#" className="hover:text-white font-anek">গোপনীয়তা নীতি</a></li>
            <li><a href="#" className="hover:text-white font-anek">রিটার্ন এবং রিফান্ড পলিসি</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold mb-4 font-anek">সোশ্যাল মিডিয়া</h3>
          <div className="flex space-x-4 mb-4">
            <a href="#" className="bg-blue-600 p-2 rounded-full border-2 text-white hover:bg-blue-700">
              <FaFacebookF />
            </a>
            <a href="#" className="bg-red-600 p-2 rounded-full border-2 text-white hover:bg-red-700">
              <FaYoutube />
            </a>
            <a href="#" className="bg-pink-600 p-2 rounded-full border-2 text-white hover:bg-red-700">
              <FaInstagram/>
            </a>
            <a href="#" className="bg-gray-600 p-2 rounded-full border-2 text-white hover:bg-red-700">
              <FaTiktok/>
            </a>
          </div>
          <a href="#" className="inline-block text-white bg-green-600 px-4 py-2 my-2 rounded font-bold font-anek hover:bg-green-700" >
            Get it on Google Play
          </a>
        </div>
      </div>

      {/* Payment Options */}
      <div className="border-t border-gray-700 mt-2 pt-2 text-center">
        
        
        <p className="mt-4 text-sm text-gray-400 font-anek">
          © {new Date().getFullYear()} Learning Lab. All rights reserved.
        </p>
      </div>
    </footer>

      {/* --- Preview Modal --- */}

      {previewOpen && selectedProduct && (

        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">

          <div className="bg-white rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col md:flex-row relative max-h-[90vh]">

            <button

              onClick={() => setPreviewOpen(false)}

              className="absolute right-4 top-4 z-10 bg-gray-100 hover:bg-gray-200 p-2 rounded-full transition"

            >

              ✕

            </button>

           

            <div className="md:w-1/2 bg-gray-100 flex items-center justify-center p-6">

              <img

                src={selectedProduct.preimge || selectedProduct.image}

                alt="Preview"

                className="max-h-[300px] md:max-h-[400px] shadow-lg rounded-lg object-contain"

                onError={(e) => e.target.src = "https://placehold.co/300x400?text=Preview"}

              />

            </div>

           

            <div className="md:w-1/2 p-8 flex flex-col justify-center">

              <h3 className="text-3xl font-bold text-gray-900 mb-2">{selectedProduct.title}</h3>

              <p className="text-gray-600 leading-relaxed mb-3">{selectedProduct.description}</p>

              <p className="text-gray-600 leading-relaxed text-sm mb-2">{selectedProduct.metadec}</p>

             

              <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl mb-6">

                <p className="text-blue-800 text-sm font-semibold">💎 Premium Content</p>

                <p className="text-blue-600 text-xs mt-1">High quality PDF and instant delivery via email.<br></br>Printed version will be available soon...</p>

              </div>



              <div className="flex items-center gap-4 mb-8">

                <span className="text-4xl font-bold text-gray-900">৳{selectedProduct.price}</span>

                <span className="text-gray-400 line-through text-lg">৳{selectedProduct.price + 150}</span>

              </div>



              <div className="flex gap-3">

                <button

                  onClick={() => openCheckout(selectedProduct)}

                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold transition-transform active:scale-95"

                >

                  Buy Now

                </button>

                <a

                  href={selectedProduct.demo}

                  target="_blank"

                  rel="noreferrer"

                  className="flex-1 border-2 border-gray-200 hover:border-gray-400 text-gray-700 py-3 rounded-xl text-center font-bold transition-colors"

                >

                  Read Demo

                </a>

              </div>

            </div>

          </div>

        </div>

      )}

      {/* --- Checkout Modal --- */}

      {checkoutOpen && selectedProduct && (

        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">

          <div className="bg-white rounded-2xl w-full max-w-4xl p-6 md:p-8 relative max-h-[90vh] overflow-y-auto shadow-2xl">

            <button onClick={() => setCheckoutOpen(false)} className="absolute right-5 top-5 text-gray-400 hover:text-gray-600">

              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">

                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />

              </svg>

            </button>

           

            <h3 className="text-2xl font-bold mb-1 border-b pb-4">Secure Checkout</h3>

           

            <form onSubmit={submitOrder} className="grid md:grid-cols-2 gap-8 mt-6">

             

              {/* Left Column: Inputs */}

              <div className="space-y-4">

                <h4 className="font-semibold text-gray-700">Student Details</h4>

                <div className="grid gap-4">

                  <input name="name" placeholder="Full Name" className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" required />

                  <input name="phone" placeholder="Phone Number (e.g. 017...)" className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" required />

                  <input name="email" type="email" placeholder="Email Address" className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" required />

                  <input name="address" placeholder="Home Address" className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />

                  <input name="college" placeholder="College / University Name" className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />

                </div>

              </div>



              {/* Right Column: Summary & Payment */}

              <div className="bg-gray-50 rounded-2xl p-6 flex flex-col h-full border border-gray-100">

                <h4 className="font-semibold text-gray-700 mb-4">Order Summary</h4>

               

                <div className="flex items-center gap-4 mb-4 pb-4 border-b border-gray-200">

                  <div className="w-16 h-16 bg-gray-200 rounded-md overflow-hidden">

                     <img src={selectedProduct.image} alt="mini" className="w-full h-full object-cover" onError={(e) => e.target.style.display='none'}/>

                  </div>

                  <div>

                    <p className="font-medium text-gray-900">{selectedProduct.title}</p>

                    <p className="text-sm text-gray-500">PDF Edition</p>

                  </div>

                  <div className="ml-auto font-bold">৳{selectedProduct.price}</div>

                </div>



                <div className="flex justify-between text-lg font-bold text-gray-900 mb-8">

                  <span>Total</span>

                  <span>৳{selectedProduct.price}</span>

                </div>



                <div className="mt-auto space-y-3">

                  <button

                    type="submit"

                    disabled={isSubmitting}

                    className={`w-full py-4 rounded-xl font-bold text-white shadow-lg flex justify-center items-center gap-2 transition-all

                      ${isSubmitting ? 'bg-orange-400 cursor-not-allowed' : 'bg-gray-700 hover:bg-gray-800 hover:shadow-orange-600/30'}

                    `}

                  >

                    {isSubmitting ? (

                      <>Processing...</>

                    ) : (

                      <>

                        Submit Order & Pay Manually

                      </>

                    )}

                  </button>



                  <button

                    type="button"

                    onClick={() => alert("bKash payment coming soon! Please use Manual order system.")}

                    className="w-full bg-pink-600 text-white py-4 rounded-xl font-bold hover:bg-pink-700 shadow-lg hover:shadow-pink-600/30 transition-all"

                  >

                    Pay with bKash (coming Soon..)

                  </button>

                  <p className="text-xs text-center text-gray-400 mt-2">Secure encrypted payment via SSL.</p>

                </div>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* --- Improved Payment Modal --- */}
      {paymentOpen && (
  <div 
    // Added 'overflow-y-auto' so the user can scroll the modal if it's longer than the screen
    className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-start md:items-center justify-center z-50 p-4 overflow-y-auto"
    onClick={() => setPaymentOpen(false)}
  >
    <div 
      // Added 'my-auto' to keep it centered vertically when content is short, 
      // but allowing it to expand when content is long.
      className="bg-white rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col md:flex-row relative my-auto"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Close Button */}
      <button 
        onClick={() => setPaymentOpen(false)}
        className="absolute top-4 right-4 text-gray-400 hover:text-black z-10 bg-white/80 rounded-full p-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Left Section: Instructions & QR */}
      <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col items-center text-center border-b md:border-b-0 md:border-r border-gray-200">
        <h3 className="text-md font-semibold font-anek text-gray-800 leading-tight mb-6">
          অর্ডার কমপ্লিট করার জন্য বিকাশ এপ ওপেন করে পেমেন্ট অপশনে যাও এবং নিচের QR CODE টি স্ক্যান করে তোমার সিলেক্ট করা প্রোডাক্ট এর সমপরিমান টাকা পেমেন্ট করো
        </h3>
        
        <div className="bg-pink-600 w-full aspect-square max-w-[280px] rounded-2xl flex items-center justify-center mb-">
          <div className="text-white text-center p-4">
            <img src="2.png" alt="QR Code" className="rounded-xl" />
          </div>
        </div>

        <h2 className="text-2xl font-black text-black mb-4">Scan Here</h2>
        
        <p className="text-red-600 font-bold font-anek text-sm">
          পেমেন্ট করার সময় রেফারেন্সে নিজের নাম লিখে দিবে
        </p>
      </div>

      {/* Right Section: Form */}
      <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col justify-center">
        <p className="text-md font-semibold text-center font-anek text-gray-800 mb-6">
          QR CODE টি স্ক্যান করে বিকাশ থেকে পেমেন্ট সম্পন্ন হলে নিচের ফর্মটি পূরণ করে Submit বাটন এ ক্লিক করো. অথবা যেকোন সমস্যায় আমাদের সাথে যোগাযোগ করো
        </p>

        <form onSubmit={submitPayment} className="space-y-4">
          <div className="space-y-1">
            <label className="block font-normal text-md font-anek text-gray-800">যে বিকাশ নাম্বার থেকে পেমেন্ট করেছো নাম্বারটি লিখো</label>
            <input
              name="bkashNumber"
              type="text"
              required
              className="w-full border-2 border-gray-400 p-2 rounded-xl focus:outline-none focus:border-green-600"
            />
          </div>

          <div className="space-y-1">
            <label className="block font-normal text-md font-anek text-gray-800">রেফারেন্সে যে নাম লিখেছো সেটি লিখো</label>
            <input
              name="reference"
              type="text"
              required
              className="w-full border-2 border-gray-400 p-2 rounded-xl focus:outline-none focus:border-green-600"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#00C853] text-white py-2 rounded-xl text-xl font-black hover:bg-green-700 transition-colors shadow-lg"
          >
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>

          <a
            href="tel:09611215151"
            className="block w-full text-center bg-[#4D69FF] text-white py-2 rounded-xl text-xl font-black hover:bg-blue-700 transition-colors shadow-lg"
          >
            Call Us- 09611215151
          </a>
        </form>
      </div>
    </div>
  </div>
)}
    </div>
  );
}
