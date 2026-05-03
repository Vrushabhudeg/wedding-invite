import { motion } from "framer-motion";

export default function WeddingInviteTemplate() {
  const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="bg-[#f8f4ef] text-[#2c1f1b] font-serif overflow-x-hidden scroll-smooth">
      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/70" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="relative z-10 px-6 text-white max-w-4xl"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="uppercase tracking-[8px] text-sm mb-6 opacity-80"
          >
            Together With Their Families
          </motion.p>

          {/* Replace Groom Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-6xl md:text-8xl font-light tracking-wide mb-4"
          >
            Groom Name
          </motion.h1>

          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-2xl md:text-4xl my-4 opacity-90"
          >
            &
          </motion.div>

          {/* Replace Bride Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="text-6xl md:text-8xl font-light tracking-wide mb-8"
          >
            Bride Name
          </motion.h1>

          <motion.p
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="text-lg md:text-xl tracking-[4px] uppercase"
          >
            Save The Date
          </motion.p>

          <p className="mt-4 text-xl md:text-2xl font-light">
            DD • MM • YYYY
          </p>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 text-white text-sm tracking-[4px] uppercase"
        >
          Scroll Down
        </motion.div>
      </section>

      {/* QUOTE SECTION */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        transition={{ duration: 0.8 }}
        className="py-28 px-6 bg-[#f5eee8] text-center relative"
      >
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,_#b08d57_1px,_transparent_1px)] bg-[size:25px_25px]" />

        <div className="max-w-3xl mx-auto relative z-10">
          <p className="text-3xl md:text-5xl leading-relaxed font-light italic text-[#4d342e]">
            “Two souls, one beautiful journey, and a lifetime of forever.”
          </p>
        </div>
      </motion.section>

      {/* COUPLE SECTION */}
      <section className="py-28 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            <div className="absolute -inset-4 border border-[#d4b996] rounded-[50px]" />

            <img
              src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop"
              alt="Couple"
              className="rounded-[40px] shadow-2xl object-cover h-[550px] w-full relative z-10 hover:scale-[1.02] transition duration-700"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="space-y-6 text-center md:text-left"
          >
            <p className="uppercase tracking-[6px] text-sm text-[#8d6e63]">
              Our Story
            </p>

            <h2 className="text-5xl md:text-6xl leading-tight">
              A Love Story Written In The Stars
            </h2>

            <div className="w-20 h-[2px] bg-[#c7a67c] mx-auto md:mx-0" />

            <p className="text-lg leading-9 text-[#5d4037]">
              This section can contain your beautiful journey, how you met,
              your engagement story, or a heartfelt note for your guests.
            </p>
          </motion.div>
        </div>
      </section>

      {/* EVENTS */}
      <section className="py-28 px-6 bg-[#f8f4ef]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto text-center"
        >
          <p className="uppercase tracking-[6px] text-sm text-[#8d6e63] mb-4">
            Wedding Events
          </p>

          <h2 className="text-5xl mb-16">Celebrate With Us</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              "Haldi Ceremony",
              "Mehendi Night",
              "Wedding Day",
            ].map((event, index) => (
              <motion.div
                key={event}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.7 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-[35px] p-10 shadow-xl hover:shadow-2xl transition duration-500 border border-[#f1e6db]"
              >
                <div className="w-12 h-12 rounded-full bg-[#f5eee8] flex items-center justify-center mx-auto mb-6 text-[#8d6e63] text-xl">
                  ✦
                </div>

                <h3 className="text-2xl mb-4">{event}</h3>
                <p className="text-[#6d4c41]">Date & Time Placeholder</p>
                <p className="mt-2 text-[#8d6e63]">Venue Placeholder</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* COUNTDOWN */}
      <section className="py-28 px-6 bg-[#2c1f1b] text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,_white_1px,_transparent_1px)] bg-[size:30px_30px]" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto relative z-10"
        >
          <p className="uppercase tracking-[6px] text-sm mb-4 opacity-70">
            Countdown To Forever
          </p>

          <h2 className="text-5xl md:text-6xl font-light mb-10">
            Wedding Countdown
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {["Days", "Hours", "Minutes", "Seconds"].map((item) => (
              <motion.div
                key={item}
                whileHover={{ scale: 1.05 }}
                className="border border-white/20 rounded-[30px] p-8 backdrop-blur-md bg-white/5"
              >
                <h3 className="text-5xl mb-2">00</h3>
                <p className="uppercase tracking-[3px] text-sm opacity-80">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* GALLERY */}
      <section className="py-28 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <p className="uppercase tracking-[6px] text-sm text-[#8d6e63] mb-4">
            Memories
          </p>

          <h2 className="text-5xl mb-16">Photo Gallery</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="overflow-hidden rounded-[35px] shadow-xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1200&auto=format&fit=crop"
                  alt="Gallery"
                  className="h-[420px] object-cover w-full hover:scale-110 transition duration-700"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* RSVP */}
      <section className="py-28 px-6 bg-[#f5eee8] text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <p className="uppercase tracking-[6px] text-sm text-[#8d6e63] mb-4">
            RSVP
          </p>

          <h2 className="text-5xl mb-6">
            We Would Love To Celebrate With You
          </h2>

          <p className="text-lg text-[#6d4c41] mb-10">
            You can later connect this to Google Forms, WhatsApp RSVP, or an
            email response section.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#2c1f1b] text-white px-12 py-5 rounded-full tracking-[3px] uppercase shadow-xl"
          >
            RSVP Soon
          </motion.button>
        </motion.div>
      </section>

      <footer className="bg-[#2c1f1b] text-white py-12 text-center">
        <p className="tracking-[4px] uppercase text-sm opacity-70">
          Made With Love
        </p>
      </footer>
    </div>
  );
}

/*
INSTALL THIS FOR ANIMATIONS:

npm install framer-motion
*/