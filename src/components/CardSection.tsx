//  const cardContents = [
//   {
//     title: 'Deity Darshan',
//     description:
//       'Experience the daily darshan of the deities at ISKCON Ghaziabad. Join us in worship and receive spiritual guidance.',
//     images: ['/darshan6.jpeg', '/darshan5.jpeg', '/darshan3.jpeg'], // 👈 change here
//   },
//   {
//   title: 'Dham Yatras',
//   description: 'Book your spiritual journeys...',
//   yatras: [
//     { name: 'Mayapur Dham', img: '/mayapur.jpeg' },
//     { name: 'Vrindavan Dham', img: '/dham.jpeg' },
//     { name: 'Jagannath Puri', img: '/puri.jpeg' },
//     { name: 'Govardhan', img: '/govardhan.jpeg' },
//   ],
//   },
//   {
//   title: 'Cultural Programs',
//   description:
//     'Join cultural events, kirtans, and workshops that celebrate devotion and art in service of the Lord.',
//   programs: [
//     { name: 'Aradhana', img: '/aradhana.jpeg' },
//     { name: 'Udgaar', img: '/udgaar.jpeg' },
//     { name: 'Umang', img: '/umang.jpeg' },
//     { name: 'Viplava', img: '/viplava.jpeg' },
//   ],
// },
//   {
//     title: 'Serving the Lord',
//     description:
//       'Participate in seva activities and contribute to the temple community. Offer your time and skills for a higher purpose.',
//     img: '/darshan3.jpeg',
//   },
//   {
//   title: 'Sessions',
//   description:
//     'Attend educational and spiritual sessions designed to enhance knowledge, practice, and devotion.',
//   sessions: [
//     { name: 'DYS (Discover Yourself)', img: '/dys.jpeg' },
//     { name: 'Bhagavad Gita', img: '/session.jpeg' },
//     { name: 'Srimad Bhagavatam', img: '/bhagavatam.jpeg' },
//   ],
// },
//   {
//     title: 'Vaishnavi Sang',
//     description:
//       'Join the Vaishnavi Sang community to connect, learn, and grow together in devotional service.',
//     img: '/vaishnavi.webp',
//   },
// ]





// export default function CardSection({ cardIndex }: { cardIndex: number }) {
//   const card = cardContents[cardIndex]

//   // Special layout for Deity Darshan
//   if (card.title === 'Deity Darshan') {
//     return (
//       <section className="mt-12 bg-gold-50 rounded-xl p-8 shadow-md text-center">
        
//         {/* Heading */}
//         <h3 className="font-serif text-3xl text-navy-900 font-bold mb-6">
//           {card.title}
//         </h3>

//         {/* Carousel */}
//         <div className="w-full overflow-x-auto flex gap-4 mb-6">
//           {['/darshan1.jpeg', '/darshan2.jpeg', '/darshan5.jpeg'].map((img, i) => (
//             <img
//               key={i}
//               src={img}
//               alt={`darshan-${i}`}
//               className="h-64 rounded-lg shadow-md"
//             />
//           ))}
//         </div>

//         {/* Button */}
//         <a
//           href="https://chat.whatsapp.com/I8q1dHuTXDoFAgT5QM7brz"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="inline-block bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition"
//         >
//           Join our Darshan group
//         </a>
//       </section>
//     )
//   }

//   if (card.title === 'Dham Yatras' && card.yatras) {
//   return (
//     <section className="mt-12 bg-gold-50 rounded-xl p-8 shadow-md">
      
//       {/* Heading */}
//       <h3 className="font-serif text-3xl text-navy-900 font-bold mb-8 text-center">
//         {card.title}
//       </h3>

//       {/* Grid */}
//       <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
//         {card.yatras.map(
//           (yatra: { name: string; img: string }, i: number) => (
//             <div
//               key={i}
//               className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
//             >
//               <img
//                 src={yatra.img}
//                 alt={yatra.name}
//                 className="w-full h-40 object-cover"
//               />
//               <div className="p-4 text-center">
//                 <h4 className="font-semibold text-lg text-navy-900">
//                   {yatra.name}
//                 </h4>
//               </div>
//             </div>
//           )
//         )}
//       </div>
//     </section>
//   )
// }


// if (card.title === 'Cultural Programs' && card.programs) {
//   return (
//     <section className="mt-12 bg-gold-50 rounded-xl p-8 shadow-md">
      
//       {/* Heading */}
//       <h3 className="font-serif text-3xl text-navy-900 font-bold mb-8 text-center">
//         {card.title}
//       </h3>

//       {/* Grid */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//         {card.programs.map(
//           (program: { name: string; img: string }, i: number) => (
//             <div
//               key={i}
//               className="relative rounded-lg overflow-hidden shadow-md group"
//             >
//               {/* Image */}
//               <img
//                 src={program.img}
//                 alt={program.name}
//                 className="w-full h-48 object-cover group-hover:scale-105 transition duration-500"
//               />

//               {/* Overlay */}
//               <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
//                 <h4 className="text-white text-lg font-semibold">
//                   {program.name}
//                 </h4>
//               </div>
//             </div>
//           )
//         )}
//       </div>
//     </section>
//   )
// }

// if (card.title === 'Sessions' && card.sessions) {
//   return (
//     <section className="mt-12 bg-gold-50 rounded-xl p-8 shadow-md">
      
//       {/* Heading */}
//       <h3 className="font-serif text-3xl text-navy-900 font-bold mb-8 text-center">
//         {card.title}
//       </h3>

//       {/* Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//         {card.sessions.map(
//           (session: { name: string; img: string }, i: number) => (
//             <div
//               key={i}
//               className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition group"
//             >
//               {/* Image */}
//               <img
//                 src={session.img}
//                 alt={session.name}
//                 className="w-full h-48 object-cover group-hover:scale-105 transition duration-500"
//               />

//               {/* Text */}
//               <div className="p-4 text-center">
//                 <h4 className="font-semibold text-lg text-navy-900">
//                   {session.name}
//                 </h4>
//               </div>
//             </div>
//           )
//         )}
//       </div>
//     </section>
//   )
// }

//   // Default layout for other cards
//   return (
//     <section className="mt-12 bg-gold-50 rounded-xl p-8 shadow-md">
//       <div className="flex flex-col lg:flex-row items-center gap-8">
//         <img
//           src={card.img}
//           alt={card.title}
//           className="w-full lg:w-1/3 h-64 object-cover rounded-lg shadow-sm"
//         />
//         <div className="lg:w-2/3">
//           <h3 className="font-serif text-3xl text-navy-900 font-bold mb-4">
//             {card.title}
//           </h3>
//           <p className="text-gray-700 font-sans text-base leading-relaxed">
//             {card.description}
//           </p>
//         </div>
//       </div>
//     </section>
//   )
// }





































import { motion } from 'framer-motion'

const cardContents = [
  {
    title: 'Deity Darshan',
    description:
      'Experience the daily darshan of the deities at ISKCON Ghaziabad. Join us in worship and receive spiritual guidance.',
    images: ['/darshan6.jpeg', '/darshan5.jpeg', '/darshan3.jpeg'],
  },
  {
    title: 'Dham Yatras',
    description: 'Book your spiritual journeys...',
    yatras: [
      { name: 'Mayapur Dham', img: '/mayapur.jpeg' },
      { name: 'Vrindavan Dham', img: '/dham.jpeg' },
      { name: 'Jagannath Puri', img: '/puri.jpeg' },
      { name: 'Govardhan', img: '/govardhan.jpeg' },
    ],
  },
  {
    title: 'Cultural Programs',
    description:
      'Join cultural events, kirtans, and workshops that celebrate devotion and art in service of the Lord.',
    programs: [
      { name: 'Aradhana', img: '/aradhana.jpeg' },
      { name: 'Udgaar', img: '/udgaar.jpeg' },
      { name: 'Umang', img: '/umang.jpeg' },
      { name: 'Viplava', img: '/viplava.jpeg' },
    ],
  },
  {
    title: 'Serving the Lord',
    description:
      'Participate in seva activities and contribute to the temple community. Offer your time and skills for a higher purpose.',
    img: '/darshan3.jpeg',
  },
  {
    title: 'Sessions',
    description:
      'Attend educational and spiritual sessions designed to enhance knowledge, practice, and devotion.',
    sessions: [
      { name: 'DYS (Discover Yourself)', img: '/dys.jpeg' },
      { name: 'Bhagavad Gita', img: '/session.jpeg' },
      { name: 'Srimad Bhagavatam', img: '/bhagavatam.jpeg' },
    ],
  },
  {
    title: 'Vaishnavi Sang',
    description:
      'Join the Vaishnavi Sang community to connect, learn, and grow together in devotional service.',
    img: '/vaishnavi.webp',
  },
]

// --- Variants ---
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

const gridContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}

const gridItem = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

const carouselContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
}

const carouselItem = {
  hidden: { opacity: 0, x: 40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

export default function CardSection({ cardIndex }: { cardIndex: number }) {
  const card = cardContents[cardIndex]

  // --- Deity Darshan ---
  if (card.title === 'Deity Darshan') {
    return (
      <section className="mt-12 bg-gold-50 rounded-xl p-8 shadow-md text-center">

        <motion.h3
          className="font-serif text-3xl text-navy-900 font-bold mb-6"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
        >
          {card.title}
        </motion.h3>

        <motion.div
          className="w-full overflow-x-auto flex gap-4 mb-6"
          variants={carouselContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.2 }}
        >
          {['/darshan1.jpeg', '/darshan2.jpeg', '/darshan5.jpeg'].map((img, i) => (
            <motion.img
              key={i}
              src={img}
              alt={`darshan-${i}`}
              className="h-64 rounded-lg shadow-md"
              variants={carouselItem}
            />
          ))}
        </motion.div>

        <motion.a
          href="https://chat.whatsapp.com/I8q1dHuTXDoFAgT5QM7brz"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
        >
          Join our Darshan group
        </motion.a>
      </section>
    )
  }

  // --- Dham Yatras ---
  if (card.title === 'Dham Yatras' && card.yatras) {
    return (
      <section className="mt-12 bg-gold-50 rounded-xl p-8 shadow-md">

        <motion.h3
          className="font-serif text-3xl text-navy-900 font-bold mb-8 text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
        >
          {card.title}
        </motion.h3>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-2 gap-6"
          variants={gridContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.1 }}
        >
          {card.yatras.map((yatra: { name: string; img: string }, i: number) => (
            <motion.div
              key={i}
              variants={gridItem}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
            >
              <img src={yatra.img} alt={yatra.name} className="w-full h-40 object-cover" />
              <div className="p-4 text-center">
                <h4 className="font-semibold text-lg text-navy-900">{yatra.name}</h4>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    )
  }

  // --- Cultural Programs ---
  if (card.title === 'Cultural Programs' && card.programs) {
    return (
      <section className="mt-12 bg-gold-50 rounded-xl p-8 shadow-md">

        <motion.h3
          className="font-serif text-3xl text-navy-900 font-bold mb-8 text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
        >
          {card.title}
        </motion.h3>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          variants={gridContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.1 }}
        >
          {card.programs.map((program: { name: string; img: string }, i: number) => (
            <motion.div
              key={i}
              variants={gridItem}
              className="relative rounded-lg overflow-hidden shadow-md group"
            >
              <img
                src={program.img}
                alt={program.name}
                className="w-full h-48 object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <h4 className="text-white text-lg font-semibold">{program.name}</h4>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    )
  }

  // --- Sessions ---
  if (card.title === 'Sessions' && card.sessions) {
    return (
      <section className="mt-12 bg-gold-50 rounded-xl p-8 shadow-md">

        <motion.h3
          className="font-serif text-3xl text-navy-900 font-bold mb-8 text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
        >
          {card.title}
        </motion.h3>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
          variants={gridContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.1 }}
        >
          {card.sessions.map((session: { name: string; img: string }, i: number) => (
            <motion.div
              key={i}
              variants={gridItem}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition group"
            >
              <img
                src={session.img}
                alt={session.name}
                className="w-full h-48 object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="p-4 text-center">
                <h4 className="font-semibold text-lg text-navy-900">{session.name}</h4>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    )
  }

  // --- Default (Serving the Lord / Vaishnavi Sang) ---
  return (
    <section className="mt-12 bg-gold-50 rounded-xl p-8 shadow-md">
      <div className="flex flex-col lg:flex-row items-center gap-8">

        <motion.img
          src={card.img}
          alt={card.title}
          className="w-full lg:w-1/3 h-64 object-cover rounded-lg shadow-sm"
          variants={fadeIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.3 }}
        />

        <motion.div
          className="lg:w-2/3"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.3 }}
        >
          <h3 className="font-serif text-3xl text-navy-900 font-bold mb-4">
            {card.title}
          </h3>
          <p className="text-gray-700 font-sans text-base leading-relaxed">
            {card.description}
          </p>
        </motion.div>

      </div>
    </section>
  )
}