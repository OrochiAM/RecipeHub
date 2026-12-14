import BunBottomImg from '../assets/burger/bun-bottom.svg';
import BunTopImg from '../assets/burger/bun-top.svg';
import CheeseImg from '../assets/burger/cheese.svg';
import LettuceImg from '../assets/burger/lettuce.svg';
import PattyImg from '../assets/burger/patty.svg';
import TomatoImg from '../assets/burger/tomato.svg';

import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export default function Loader() {
  useGSAP(
    () => {
      gsap.from('.loader img', {
        yPercent: -200,
        opacity: 0,
        stagger: {
          each: 0.15,
          from: 'end',
        },
        ease: 'power3',
        repeatDelay: 0.3,
        yoyo: true,
        repeat: -1,
      });
    },
    { scope: '.loader' },
  );

  return (
    <section className="loader-section">
      <div className="loader">
        <img src={BunTopImg} className="bun-top" />
        <img src={LettuceImg} className="lettuce" />
        <img src={TomatoImg} className="tomato" />
        <img src={CheeseImg} className="cheese" />
        <img src={PattyImg} className="patty" />
        <img src={BunBottomImg} className="bun-bottom" />
        <p>Loading...</p>
      </div>
    </section>
  );
}
