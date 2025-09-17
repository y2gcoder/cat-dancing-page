const CatSvg = ({ className }) => (
  <svg
    className={className}
    width="200"
    height="200"
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g id="cat">
      {/* 몸통 */}
      <ellipse cx="100" cy="140" rx="45" ry="35" fill="#FFA500" stroke="#FF8C00" strokeWidth="2"/>

      {/* 머리 */}
      <circle cx="100" cy="80" r="35" fill="#FFA500" stroke="#FF8C00" strokeWidth="2"/>

      {/* 왼쪽 귀 */}
      <path d="M70 60 L65 40 L80 50 Z" fill="#FFA500" stroke="#FF8C00" strokeWidth="2"/>

      {/* 오른쪽 귀 */}
      <path d="M130 60 L135 40 L120 50 Z" fill="#FFA500" stroke="#FF8C00" strokeWidth="2"/>

      {/* 왼쪽 눈 */}
      <circle cx="85" cy="75" r="8" fill="white"/>
      <circle cx="87" cy="77" r="5" fill="black"/>
      <circle cx="88" cy="75" r="2" fill="white"/>

      {/* 오른쪽 눈 */}
      <circle cx="115" cy="75" r="8" fill="white"/>
      <circle cx="113" cy="77" r="5" fill="black"/>
      <circle cx="114" cy="75" r="2" fill="white"/>

      {/* 코 */}
      <path d="M100 85 L95 92 L100 95 L105 92 Z" fill="#FF69B4"/>

      {/* 입 */}
      <path d="M100 95 Q90 100 85 95" stroke="#8B4513" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M100 95 Q110 100 115 95" stroke="#8B4513" strokeWidth="2" fill="none" strokeLinecap="round"/>

      {/* 수염 왼쪽 */}
      <line x1="40" y1="75" x2="70" y2="80" stroke="#8B4513" strokeWidth="1.5"/>
      <line x1="40" y1="85" x2="70" y2="85" stroke="#8B4513" strokeWidth="1.5"/>
      <line x1="40" y1="95" x2="70" y2="90" stroke="#8B4513" strokeWidth="1.5"/>

      {/* 수염 오른쪽 */}
      <line x1="160" y1="75" x2="130" y2="80" stroke="#8B4513" strokeWidth="1.5"/>
      <line x1="160" y1="85" x2="130" y2="85" stroke="#8B4513" strokeWidth="1.5"/>
      <line x1="160" y1="95" x2="130" y2="90" stroke="#8B4513" strokeWidth="1.5"/>

      {/* 앞발 왼쪽 */}
      <ellipse cx="75" cy="165" rx="12" ry="20" fill="#FFA500" stroke="#FF8C00" strokeWidth="2"/>

      {/* 앞발 오른쪽 */}
      <ellipse cx="125" cy="165" rx="12" ry="20" fill="#FFA500" stroke="#FF8C00" strokeWidth="2"/>

      {/* 꼬리 */}
      <path d="M145 140 Q180 120 175 80 Q172 70 178 65"
        stroke="#FFA500"
        strokeWidth="18"
        fill="none"
        strokeLinecap="round"/>
      <path d="M145 140 Q180 120 175 80 Q172 70 178 65"
        stroke="#FF8C00"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"/>

      {/* 배 무늬 */}
      <ellipse cx="100" cy="140" rx="25" ry="20" fill="#FFE4B5" opacity="0.7"/>
    </g>
  </svg>
);

export default CatSvg;