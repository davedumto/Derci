"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// Floating decorative elements component
const FloatingHearts = () => {
  const hearts = [
    { size: 20, left: "5%", delay: 0, duration: 8 },
    { size: 15, left: "15%", delay: 1, duration: 10 },
    { size: 25, left: "25%", delay: 2, duration: 7 },
    { size: 18, left: "75%", delay: 0.5, duration: 9 },
    { size: 22, left: "85%", delay: 1.5, duration: 11 },
    { size: 16, left: "92%", delay: 2.5, duration: 8 },
    { size: 20, left: "45%", delay: 3, duration: 10 },
    { size: 14, left: "55%", delay: 0.8, duration: 9 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-300/40"
          style={{ left: heart.left, fontSize: heart.size }}
          initial={{ y: "100vh", opacity: 0, rotate: 0 }}
          animate={{
            y: "-100vh",
            opacity: [0, 0.6, 0.6, 0],
            rotate: [0, 15, -15, 0],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          ♥
        </motion.div>
      ))}
    </div>
  );
};

// Sparkle component
const Sparkle = ({ style }: { style: React.CSSProperties }) => (
  <motion.div
    className="absolute text-yellow-300/70"
    style={style}
    initial={{ opacity: 0, scale: 0, rotate: 0 }}
    animate={{
      opacity: [0, 1, 0],
      scale: [0, 1, 0],
      rotate: [0, 180, 360],
    }}
    transition={{
      duration: 2,
      repeat: Infinity,
      repeatDelay: Math.random() * 3,
    }}
  >
    ✦
  </motion.div>
);

// Scroll indicator component
const ScrollIndicator = () => (
  <motion.div
    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 2, duration: 1 }}
  >
    <motion.span
      className="text-white/80 text-sm tracking-widest uppercase"
      style={{ fontFamily: "var(--font-quicksand)" }}
    >
      Scroll to read
    </motion.span>
    <motion.div
      className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-2"
      animate={{ y: [0, 5, 0] }}
      transition={{ duration: 1.5, repeat: Infinity }}
    >
      <motion.div
        className="w-1.5 h-1.5 bg-white rounded-full"
        animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
    </motion.div>
  </motion.div>
);

// Hero section
const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -100]);

  return (
    <motion.section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #ff6b9d 0%, #c44569 25%, #f8b4d9 50%, #ff8fab 75%, #ffc2d1 100%)",
        backgroundSize: "400% 400%",
      }}
      animate={{
        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
      }}
      transition={{
        duration: 15,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      {/* Decorative circles */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-white/10 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full bg-pink-200/20 blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.2, 0.4] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-rose-300/20 blur-2xl"
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity }}
        />
      </div>

      {/* Sparkles */}
      <Sparkle style={{ top: "15%", left: "20%", fontSize: 24 }} />
      <Sparkle style={{ top: "25%", right: "15%", fontSize: 18 }} />
      <Sparkle style={{ bottom: "30%", left: "10%", fontSize: 20 }} />
      <Sparkle style={{ bottom: "20%", right: "25%", fontSize: 22 }} />
      <Sparkle style={{ top: "40%", left: "30%", fontSize: 16 }} />

      <motion.div
        style={{ opacity, scale, y }}
        className="relative z-10 text-center px-6"
      >
        {/* Decorative hearts */}
        <motion.div
          className="absolute -top-16 left-1/2 -translate-x-1/2 text-4xl text-white/60"
          animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          💕
        </motion.div>

        {/* Main title */}
        <motion.h1
          style={{ 
            fontFamily: "var(--font-dancing-script)",
            fontSize: 'clamp(3rem, 10vw, 6rem)',
            color: 'white',
            marginBottom: '16px',
            textShadow: '2px 2px 8px rgba(0,0,0,0.3), 0 0 40px rgba(255,255,255,0.5)'
          }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          Happy Birthday
        </motion.h1>

        <motion.div
          className="relative inline-block"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
        >
          <motion.h2
            style={{ 
              fontFamily: "var(--font-dancing-script)",
              fontSize: 'clamp(4rem, 15vw, 10rem)',
              color: 'white',
              fontWeight: 'bold',
              textShadow: '3px 3px 12px rgba(0,0,0,0.4), 0 0 60px rgba(255,255,255,0.6)'
            }}
            animate={{
              textShadow: [
                "3px 3px 12px rgba(0,0,0,0.4), 0 0 30px rgba(255,255,255,0.5)",
                "3px 3px 12px rgba(0,0,0,0.4), 0 0 60px rgba(255,255,255,0.8)",
                "3px 3px 12px rgba(0,0,0,0.4), 0 0 30px rgba(255,255,255,0.5)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Deraa
          </motion.h2>

          {/* Underline decoration */}
          <motion.div
            className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/80 to-transparent rounded-full"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 1 }}
          />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          style={{ 
            fontFamily: "var(--font-cormorant)",
            fontSize: 'clamp(1.25rem, 4vw, 1.75rem)',
            color: 'white',
            marginTop: '32px',
            letterSpacing: '0.05em',
            textShadow: '1px 1px 6px rgba(0,0,0,0.3)'
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          ✨ A letter of gratitude and love ✨
        </motion.p>

        {/* Decorative elements */}
        <motion.div
          className="flex justify-center gap-4 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          {["🌸", "💖", "🌸"].map((emoji, i) => (
            <motion.span
              key={i}
              className="text-3xl"
              animate={{ y: [0, -8, 0], rotate: [0, 10, -10, 0] }}
              transition={{
                duration: 2,
                delay: i * 0.2,
                repeat: Infinity,
              }}
            >
              {emoji}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>

      <ScrollIndicator />
    </motion.section>
  );
};

// Letter paragraph component with scroll animation
const LetterParagraph = ({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) => (
  <motion.p
    className="text-lg sm:text-xl md:text-2xl leading-relaxed sm:leading-loose text-gray-700 mb-8 sm:mb-12 text-center"
    style={{
      fontFamily: "var(--font-cormorant)",
      lineHeight: 2,
    }}
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{
      duration: 0.9,
      delay: delay,
      ease: [0.25, 0.1, 0.25, 1],
    }}
    viewport={{ once: true, margin: "-80px" }}
  >
    {children}
  </motion.p>
);

// Decorative divider
const Divider = () => (
  <motion.div
    className="flex items-center justify-center gap-4 my-12 sm:my-16"
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true }}
  >
    <div className="w-16 sm:w-24 h-px bg-gradient-to-r from-transparent to-pink-300" />
    <motion.span
      className="text-2xl sm:text-3xl text-pink-400"
      animate={{ rotate: [0, 10, -10, 0] }}
      transition={{ duration: 4, repeat: Infinity }}
    >
      🌸
    </motion.span>
    <div className="w-16 sm:w-24 h-px bg-gradient-to-l from-transparent to-pink-300" />
  </motion.div>
);

// Letter content section
const LetterSection = () => {
  const paragraphs = [
    "They say angels are heavenly beings, distant, untouchable, existing in realms we can only imagine. But in my years on this earth, I've come to understand a truth that disrupts that narrative: angels do walk among us. And I am fortunate enough to call one of them my friend.",

    "I've tried to pinpoint the exact moment we first connected, the day, the conversation, the circumstance that made me think, \"This person is different.\" But honestly? I can't remember the specifics. What I do remember is everything that followed. The days after we met. The conversations that unfolded. The way your presence quietly shifted something in my world. And the more I've come to know you, the more convinced I am: angels aren't just celestial. Some of them are right here, navigating life's chaos with a grace most of us can't comprehend. And you? You're one of them.",

    "Life is filled with trouble. Drama. Disappointment. Noise. But having people like you around makes me see the beauty in it all, the beauty in knowing there are people strong enough to harness peace despite the storms they've weathered. You are one of those rare, unshakable souls. I watch you. I study you. Not in a strange way, but in the way you observe someone who intrigues you deeply. Not many people do that to me. And yes, I know you've probably wondered: *Why does this guy pay so much attention? Why does he send me things, teach me things, carve out time from his schedule?*",

    "Let me tell you why. Adoration transcends words. When you admire someone for the qualities they carry, their determination, their resilience, their refusal to let circumstances define them, everything you do for them feels like the least you could do. That's how I feel about you. I see your personality. I see how much of a go-getter you are. How determined. How unyielding. I see someone who promised herself she wouldn't give up, and that promise? You've kept it. That inspires me. You inspire me.",

    "I'll never forget the first time I saw you selling sweets. I was shocked, not in a pitying way, but in an \"I respect this person immensely\" way. Here was this beautiful, dignified woman bold enough to do what needed to be done. No shame. No hesitation. Just purpose. And at that moment, something in me said: *I need to teach her something.* Not because you needed saving, but because I saw potential that deserved to be sharpened. I watched you hustle. I watched you learn. And what made me happiest wasn't just that you learned, it was that you *grew.* That's the thing about you. You don't just absorb information. You transform because of it. You become. And watching you evolve into the woman God destined you to be? That's been one of the greatest privileges of my life.",

    "A lot of people don't understand the power of friendship. But I don't take friendships lightly. I adore my friends. I love them. I care for them deeply. And you? You're not just my friend. You're someone who taught me what real growth looks like. You've shown me what it means to be eager to succeed. What it means to try, fail, and try again without losing heart. You've taught me that resilience isn't loud, it's quiet, persistent, and unshakable.",

    "I don't know how many times I can say this, but I need you to hear it today: You are an awesome person. A beautiful soul. An attractive spirit. A lovely, lovable human being. You are *good*, genuinely, authentically good. And I know you may be going through fire right now. But fire doesn't destroy gold, it refines it. It makes it stronger, purer, more radiant. That's what's happening to you.",

    "You probably don't know this, but I don't receive gifts often. And when I do, I don't know how to react. My first instinct is always to retaliate, to buy something back because I don't know if I should just accept it or what. But that book you gave me? It sits on my shelf as a display. I scribbled everything I could on it because it's *my* book, given to me by *my friend*. And every time I see it, I'm reminded of you. Of your thoughtfulness. Of the kind of person you are. That book marked me more than you know.",

    "Today, I want you to know something with absolute certainty: You are loved. Not because someone is looking to gain something from loving you, but because you are an absolutely lovely person who deserves all the care, adoration, and celebration this world can offer. You go around spreading love without even realizing you're a smile creator. You light up rooms without trying. You make people feel seen without effort. That's rare. That's powerful. That's *you.*",

    "Thank you for all the times you sat and listened to me ramble and teach. Thank you for the times you listened when I needed to talk through something. Thank you for being exactly who you are, no pretense, no performance, just authenticity. I'm praying that all your wishes, all your prayers, are answered this year. I'm praying that God surrounds you with the love you so freely give to others. I'm praying that 2026 is the year you see everything you've been believing for come to life.",

    "Happy birthday, my friend. You deserve the world.",
  ];

  return (
    <section className="relative w-full py-20 sm:py-32 px-8 sm:px-10 md:px-6 bg-gradient-to-b from-white via-pink-50/30 to-white flex justify-center">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-pink-100/50 blur-3xl" />
        <div className="absolute bottom-40 right-10 w-48 h-48 rounded-full bg-rose-100/40 blur-3xl" />
        <div className="absolute top-1/2 left-1/4 w-24 h-24 rounded-full bg-pink-200/30 blur-2xl" />
      </div>

      <div className="w-full max-w-3xl relative z-10" style={{ padding: '0 24px' }}>
        {/* Opening decoration */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.span
            className="text-6xl sm:text-7xl text-pink-400"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            💌
          </motion.span>
          <h3
            className="text-3xl sm:text-4xl text-pink-600 mt-6"
            style={{ fontFamily: "var(--font-dancing-script)" }}
          >
            Dear Deraa,
          </h3>
        </motion.div>

        {/* Letter paragraphs */}
        {paragraphs.map((text, index) => (
          <div key={index}>
            <LetterParagraph delay={index === 0 ? 0.2 : 0}>
              {text}
            </LetterParagraph>
            {index === 4 && <Divider />}
            {index === 6 && <Divider />}
          </div>
        ))}

        {/* Signature */}
        <motion.div
          className="text-right mt-16"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p
            className="text-2xl sm:text-3xl text-pink-600"
            style={{ fontFamily: "var(--font-dancing-script)" }}
          >
            With all my heart,
          </p>
          <p
            className="text-xl sm:text-2xl text-gray-600 mt-2 italic"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Ejere David
          </p>
        </motion.div>
      </div>
    </section>
  );
};

// Birthday wishes section
const BirthdayWishesSection = () => (
  <section
    style={{
      position: 'relative',
      padding: '100px 24px',
      overflow: 'hidden',
      background:
        "linear-gradient(135deg, #ff85a2 0%, #ff6b9d 25%, #f8b4d9 50%, #ffc2d1 75%, #ffb6c1 100%)",
    }}
  >
    {/* Animated background elements */}
    <motion.div
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(circle at 20% 80%, rgba(255,255,255,0.15) 0%, transparent 50%)",
      }}
      animate={{
        opacity: [0.5, 0.8, 0.5],
      }}
      transition={{ duration: 4, repeat: Infinity }}
    />

    <motion.div
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)",
      }}
      animate={{
        opacity: [0.8, 0.5, 0.8],
      }}
      transition={{ duration: 5, repeat: Infinity }}
    />

    <div style={{ 
      maxWidth: '900px', 
      margin: '0 auto', 
      textAlign: 'center', 
      position: 'relative', 
      zIndex: 10, 
      padding: '0 24px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      {/* Confetti-like elements */}
      {[
        { left: "10%", top: "15%" },
        { left: "25%", top: "80%" },
        { left: "40%", top: "25%" },
        { left: "55%", top: "70%" },
        { left: "70%", top: "10%" },
        { left: "85%", top: "60%" },
        { left: "15%", top: "45%" },
        { left: "30%", top: "90%" },
        { left: "60%", top: "35%" },
        { left: "75%", top: "55%" },
        { left: "90%", top: "20%" },
        { left: "5%", top: "75%" },
      ].map((pos, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl"
          style={{
            left: pos.left,
            top: pos.top,
          }}
          initial={{ opacity: 0, scale: 0, rotate: 0 }}
          whileInView={{
            opacity: [0, 1, 1, 0],
            scale: [0, 1, 1, 0],
            rotate: [0, 180, 360],
            y: [0, -30, -60],
          }}
          transition={{
            duration: 3,
            delay: i * 0.2,
            repeat: Infinity,
            repeatDelay: 2,
          }}
          viewport={{ once: false }}
        >
          {["✨", "💖", "🎀", "🌸", "💕", "⭐"][i % 6]}
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
        viewport={{ once: true }}
      >
        <motion.div
          style={{ fontSize: '4rem', marginBottom: '24px' }}
          animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          🎂
        </motion.div>

        <h2
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white mb-8"
          style={{
            fontFamily: "var(--font-dancing-script)",
            textShadow:
              "0 4px 30px rgba(0,0,0,0.1), 0 0 60px rgba(255,255,255,0.3)",
          }}
        >
          Happy Birthday!
        </h2>
      </motion.div>

      <motion.p
        style={{ 
          fontFamily: "var(--font-cormorant)",
          fontSize: '1.5rem',
          color: 'rgba(255,255,255,0.95)',
          lineHeight: 1.8,
          maxWidth: '600px',
          margin: '0 auto 32px auto',
          padding: '0 16px'
        }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        viewport={{ once: true }}
      >
        May this year bring you endless joy, beautiful adventures, and all the
        love your heart can hold. You deserve the world and more. 💕
      </motion.p>

      <motion.div
        style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '48px' }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        viewport={{ once: true }}
      >
        {["🎈", "🎁", "🎉", "💝", "🌹"].map((emoji, i) => (
          <motion.span
            key={i}
            style={{ fontSize: '2.5rem' }}
            animate={{
              y: [0, -12, 0],
              rotate: [0, 8, -8, 0],
            }}
            transition={{
              duration: 3,
              delay: i * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {emoji}
          </motion.span>
        ))}
      </motion.div>
    </div>
  </section>
);

// Footer
const Footer = () => (
  <footer style={{ 
    padding: '48px 24px', 
    background: 'linear-gradient(to bottom, #fce4ec, #fff0f5)',
    textAlign: 'center'
  }}>
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <p
        style={{ 
          fontFamily: "var(--font-dancing-script)",
          fontSize: '1.125rem',
          color: 'rgba(219, 39, 119, 0.8)'
        }}
      >
        Made with 💖 for someone special
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '16px' }}>
        {["💕", "🌸", "✨"].map((emoji, i) => (
          <motion.span
            key={i}
            style={{ fontSize: '1.25rem' }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
          >
            {emoji}
          </motion.span>
        ))}
      </div>
    </motion.div>
  </footer>
);

// Main page component
export default function Home() {
  return (
    <main className="relative">
      <FloatingHearts />
      <HeroSection />
      <LetterSection />
      <BirthdayWishesSection />
      <Footer />
    </main>
  );
}
