import { useState } from 'react';
import CatSvg from './CatSvg';
import './DancingCat.css';

const DancingCat = () => {
  const [isPlaying, setIsPlaying] = useState(true);

  const toggleAnimation = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="dancing-cat-container">
      <h1 className="title">🎵 춤추는 고양이 🎵</h1>

      <div className="stage">
        <CatSvg className={`cat ${isPlaying ? 'dancing' : ''}`} />

        <div className="sparkles">
          <span className="sparkle">✨</span>
          <span className="sparkle">✨</span>
          <span className="sparkle">✨</span>
          <span className="sparkle">✨</span>
        </div>

        <div className="music-notes">
          <span className="note">♪</span>
          <span className="note">♫</span>
          <span className="note">♪</span>
          <span className="note">♬</span>
        </div>
      </div>

      <div className="controls">
        <button
          className={`control-button ${isPlaying ? 'stop' : 'play'}`}
          onClick={toggleAnimation}
        >
          {isPlaying ? '⏸️ 정지' : '▶️ 재생'}
        </button>
      </div>

      <div className="floor"></div>
    </div>
  );
};

export default DancingCat;