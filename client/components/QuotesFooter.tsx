"use client";

import { useEffect, useState } from "react";

const QUOTES: { text: string; author?: string }[] = [
  { text: "Aerodynamics are for people who can’t build engines.", author: "Enzo Ferrari" },
  { text: "To achieve anything in this game, you must be prepared to dabble in the boundary of disaster.", author: "Stirling Moss" },
  { text: "If everything seems under control, you're just not going fast enough.", author: "Mario Andretti" },
  { text: "The lead car is unique, except for the one behind it which is identical.", author: "Murray Walker" },
  { text: "When you are fitted in a racing car and you race to win, second or third place is not enough.", author: "Ayrton Senna" },
  { text: "You cannot overtake 15 cars in sunny weather... but you can when it’s raining.", author: "Ayrton Senna" },
  { text: "When you’re racing, it’s life. Anything that happens before or after is just waiting.", author: "Steve McQueen" },
  { text: "The car is an extension of yourself.", author: "Niki Lauda" },
  { text: "Straight roads are for fast cars, turns are for fast drivers.", author: "Colin McRae" },
  { text: "Winning is the most important. Everything is consequence of that.", author: "Ayrton Senna" },
  { text: "Racing is a matter of spirit, not strength.", author: "Jan Magnussen" },
  { text: "It’s like driving a car at night. You never see further than your headlights, but you can make the whole trip that way.", author: "E. L. Doctorow" },
  { text: "Racing is life. Anything before or after is just waiting.", author: "Steve McQueen" },
  { text: "Second place is just the first place loser.", author: "Dale Earnhardt" },
  { text: "The winner ain’t the one with the fastest car, it’s the one who refuses to lose.", author: "Dale Earnhardt" },
  { text: "I am an artist. The track is my canvas, and the car is my brush.", author: "Graham Hill" },
  { text: "Each driver has its limit. My limit is a little bit further than others.", author: "Ayrton Senna" },
  { text: "To finish first, you must first finish.", author: "Juan Manuel Fangio" },
  { text: "You don’t have to be crazy to be a racing driver, but it helps.", author: "Eddie Irvine" },
  { text: "It’s not always possible to be the best, but it is always possible to improve your own performance.", author: "Jackie Stewart" },
  { text: "You can’t make a racing car better by just adding horsepower.", author: "Niki Lauda" },
  { text: "Every driver has his limit. My limit is a little bit further than others.", author: "Ayrton Senna" },
  { text: "Never think that you can’t do something. It’s about attitude.", author: "Lewis Hamilton" },
  { text: "Racing is the best way to test the limits of human and machine.", author: "Michael Schumacher" },
  { text: "Pressure makes diamonds.", author: "Lewis Hamilton" },
  { text: "Sometimes you have to let the car feel the road, not fight it.", author: "Sebastian Vettel" },
  { text: "You must always strive to be the best, but never believe that you are.", author: "Juan Manuel Fangio" },
  { text: "Every race is a new beginning.", author: "Fernando Alonso" },
  { text: "A driver’s mind must be sharper than his tires.", author: "Max Verstappen" },
];
export default function QuotesFooter() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(Math.floor(Math.random() * QUOTES.length));

    const now = Date.now();
    const msToNextMinute = 60000 - (now % 60000);

    const advance = () => setIndex((i) => (i + 1) % QUOTES.length);

    const t = setTimeout(() => {
      advance();
      const iv = setInterval(advance, 60000);
      (window as any)._quotesFooterInterval = iv;
    }, msToNextMinute);

    return () => {
      clearTimeout(t);
      const iv = (window as any)._quotesFooterInterval;
      if (iv) clearInterval(iv);
    };
  }, []);

  const q = QUOTES[index];

  return (
    <div className="py-4">
      <div className="text-center">
        <div className="italic text-[#f5f5f5]">
          “{q.text}”
          {q.author && (
            <span className="block mt-2 font-bold text-[#e10600]">{q.author}</span>
          )}
        </div>
      </div>
    </div>
  );
}
