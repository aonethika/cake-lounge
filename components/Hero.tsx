// "use client";

// import { Phone, MessageCircle } from "lucide-react";
// import { motion } from "framer-motion";

// export default function Hero() {
//   return (
//     <section className="relative text-white overflow-hidden">

//       {/* DRIP */}
//       <motion.svg
//   viewBox="0 0 1440 200"
//   className="absolute top-0 left-0 w-full opacity-90"
//   initial={{ y: -120, opacity: 0 }}
//   animate={{ y: -10, opacity: 1 }}
//   transition={{ duration: 1.2, ease: "easeOut" }}
// >
//  <motion.path
//   d="M0,80 C180,160 360,40 540,100 C720,160 900,60 1080,120 C1260,180 1440,80 1440,80 L1440,0 L0,0 Z"
//   fill="#b3a8a8"
//   animate={{ y: [0, 6, 0] }}
//   transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
// />
// </motion.svg>

//       {/* CONTENT */}
//       <div className="relative z-10 px-6 py-28 max-w-6xl mx-auto">

//         {/* <motion.h1
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="text-4xl md:text-6xl font-bold leading-tight"
//         >
//           Cake Lounge
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.2 }}
//           className="mt-4 text-gray-400 max-w-xl"
//         >
//           Premium handcrafted cakes in Ramanattukara. Fresh, elegant, and made for every celebration.
//         </motion.p> */}

//         {/* <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.4 }}
//           className="mt-8 flex gap-4"
//         >
//           <a
//             href="https://wa.me/91XXXXXXXXXX"
//             target="_blank"
//             className="flex items-center gap-2 bg-green-600 hover:bg-green-700 px-6 py-3 rounded-full font-medium transition"
//           >
//             <MessageCircle size={18} />
//             WhatsApp Order
//           </a>

//           <a
//             href="tel:+91XXXXXXXXXX"
//             className="flex items-center gap-2 border border-gray-600 hover:border-white px-6 py-3 rounded-full font-medium transition"
//           >
//             <Phone size={18} />
//             Call Now
//           </a>
//         </motion.div> */}

//       </div>
//     </section>
//   );
// }