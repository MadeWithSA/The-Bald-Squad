import React, { useEffect, useState } from 'react';
import './Preloader.css';
import logoImg from '../assets/logo.png';

export default function Preloader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [hiding, setHiding] = useState(false);

  useEffect(() => {
    // Плавная имитация загрузки от 0 до 100%
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setHiding(true), 250);
          setTimeout(() => {
            if (onFinish) onFinish();
          }, 950); // ждём окончания CSS-анимации исчезновения
          return 100;
        }
        // Неравномерный шаг выглядит реалистичнее
        const step = Math.floor(Math.random() * 14) + 6;
        return Math.min(prev + step, 100);
      });
    }, 90);

    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <div className={`preloader ${hiding ? 'preloader--hide' : ''}`}>
      <div className="preloader__glow" />

      <div className="preloader__center">
        <div className="preloader__logo-wrap">
          <div className="preloader__ring" />
          <div className="preloader__ring-inner" />
          <img src={logoImg} alt="Группа лысых" className="preloader__logo" />
        </div>

        <h1 className="preloader__title">ГРУППА ЛЫСЫХ</h1>
        <p className="preloader__subtitle">КРЕПКИЙ КОФЕ • ОСТРЫЕ БРИТВЫ</p>

        <div className="preloader__bar">
          <div
            className="preloader__bar-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="preloader__percent">{progress}%</span>
      </div>
    </div>
  );
}
