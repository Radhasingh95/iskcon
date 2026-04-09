import React from "react";
import { motion } from "framer-motion";

type ScheduleItem = {
  name: string;
  time: string;
};

const schedule: ScheduleItem[] = [
  { name: "Mangla Aarti", time: "4:30 AM" },
  { name: "Online Japa Session", time: "05:00 AM" },
  { name: "Darshan Aarti", time: "7:15 AM" },
  { name: "Bhagavatam Lecture", time: "8:00 AM" },
  { name: "Bhoga Aarti", time: "12:30 PM" },
  { name: "Utthaan Aarti", time: "04:15 PM" },
  { name: "Gaur Aarti", time: "07:00 PM" },
  { name: "Bhagwat Gita Lecture", time: "07:30 PM" },
  { name: "Shayan Aarti", time: "08:30 PM" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const listContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const listItem = {
  hidden: { opacity: 0, x: -20 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

const DarshanSchedule: React.FC = () => {
  return (
    <section id="schedule" className="py-16 px-4 bg-gray-50 text-center">

      {/* Heading */}
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-gray-800"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.5 }}
      >
        Temple Schedule
      </motion.h2>

      {/* Subtitle */}
      <motion.p
        className="mt-3 text-gray-500"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.5 }}
        transition={{ delay: 0.1 }}
      >
        Experience the divine atmosphere throughout the day.
      </motion.p>

      {/* Card */}
      <motion.div
        className="max-w-xl mx-auto mt-10 rounded-2xl p-6 text-white shadow-xl bg-gradient-to-br from-purple-300 via-purple-400 to-purple-500"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.2 }}
      >
        <h3 className="text-xl font-semibold mb-6">Daily Darshan</h3>

        {/* Staggered list */}
        <motion.div
          className="space-y-4"
          variants={listContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.1 }}
        >
          {schedule.map((item, index) => (
            <motion.div
              key={index}
              variants={listItem}
              className="flex items-center justify-between bg-white/10 px-4 py-3 rounded-lg hover:bg-white/20 transition"
            >
              <span>{item.name}</span>
              <span className="text-sm bg-white/20 px-3 py-1 rounded-full">
                {item.time}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default DarshanSchedule;