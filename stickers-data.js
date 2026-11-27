// 26 high-craft editorial botanical, pearl, glass & archival transparent SVG ornaments
// Embedded as data:image/svg+xml URIs so offline file:// PNG & GIF export never taints canvas
(() => {
  const raw = [
    // --- BOTANICAL (9) ---
    {
      id: "pressed-lily",
      name: "Pressed Lily",
      category: "botanical",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" fill="none">
        <defs><radialGradient id="pl1" cx="50%" cy="50%" r="55%"><stop offset="0%" stop-color="#fff8f0"/><stop offset="65%" stop-color="#f7dce4"/><stop offset="100%" stop-color="#e5b3c4" stop-opacity="0.88"/></radialGradient></defs>
        <path d="M90 164 C88 134 94 112 90 88" stroke="#7d9074" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M90 132 C70 126 56 112 52 100 C68 102 82 114 90 128" fill="#c7d8be" fill-opacity="0.7" stroke="#7d9074" stroke-width="1.4"/>
        <g fill="url(#pl1)" stroke="#c88a9e" stroke-width="1.4">
          <path d="M90 88 C74 58 76 24 90 16 C104 24 106 58 90 88 Z"/>
          <path d="M90 88 C74 58 76 24 90 16 C104 24 106 58 90 88 Z" transform="rotate(60 90 88)"/>
          <path d="M90 88 C74 58 76 24 90 16 C104 24 106 58 90 88 Z" transform="rotate(120 90 88)"/>
          <path d="M90 88 C74 58 76 24 90 16 C104 24 106 58 90 88 Z" transform="rotate(180 90 88)"/>
          <path d="M90 88 C74 58 76 24 90 16 C104 24 106 58 90 88 Z" transform="rotate(240 90 88)"/>
          <path d="M90 88 C74 58 76 24 90 16 C104 24 106 58 90 88 Z" transform="rotate(300 90 88)"/>
        </g>
        <circle cx="90" cy="88" r="8" fill="#e8c888" stroke="#b9904c" stroke-width="1.2"/>
      </svg>`
    },
    {
      id: "camellia",
      name: "Ivory Camellia",
      category: "botanical",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" fill="none">
        <defs><radialGradient id="cm1" cx="45%" cy="40%" r="60%"><stop offset="0%" stop-color="#ffffff"/><stop offset="65%" stop-color="#f7efe6"/><stop offset="100%" stop-color="#e3d2c3"/></radialGradient></defs>
        <g fill="url(#cm1)" stroke="#c7b29e" stroke-width="1.4">
          <circle cx="90" cy="46" r="28"/><circle cx="130" cy="74" r="28"/><circle cx="116" cy="122" r="28"/><circle cx="64" cy="122" r="28"/><circle cx="50" cy="74" r="28"/>
        </g>
        <g fill="#fffdf9" stroke="#d5c2b0" stroke-width="1.3">
          <circle cx="90" cy="64" r="20"/><circle cx="112" cy="84" r="20"/><circle cx="102" cy="108" r="20"/><circle cx="78" cy="108" r="20"/><circle cx="68" cy="84" r="20"/>
        </g>
        <circle cx="90" cy="90" r="14" fill="#f2d694" stroke="#c79e54" stroke-width="1.3"/>
      </svg>`
    },
    {
      id: "sakura-branch",
      name: "Sakura Twig",
      category: "botanical",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 150" fill="none">
        <path d="M18 128 C68 104 120 76 192 26" stroke="#8c6d63" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M94 86 C112 66 132 58 152 58" stroke="#8c6d63" stroke-width="1.8" stroke-linecap="round"/>
        <g fill="#fbd7e3" stroke="#d48ba3" stroke-width="1.2">
          <circle cx="74" cy="88" r="11"/><circle cx="88" cy="78" r="11"/><circle cx="94" cy="94" r="11"/><circle cx="80" cy="102" r="11"/><circle cx="68" cy="96" r="10"/>
          <circle cx="144" cy="52" r="9"/><circle cx="156" cy="44" r="9"/><circle cx="160" cy="58" r="9"/><circle cx="148" cy="64" r="9"/>
          <circle cx="176" cy="28" r="7"/><circle cx="186" cy="24" r="7"/><circle cx="184" cy="36" r="7"/>
        </g>
        <circle cx="81" cy="92" r="5" fill="#f2d388"/><circle cx="152" cy="54" r="4" fill="#f2d388"/><circle cx="182" cy="29" r="3" fill="#f2d388"/>
      </svg>`
    },
    {
      id: "pressed-pansy",
      name: "Violet Pansy",
      category: "botanical",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 170" fill="none">
        <defs><radialGradient id="pn1" cx="50%" cy="50%" r="55%"><stop offset="0%" stop-color="#f5ebff"/><stop offset="60%" stop-color="#c9b1e8"/><stop offset="100%" stop-color="#8b6ab5"/></radialGradient></defs>
        <ellipse cx="64" cy="56" rx="30" ry="34" fill="url(#pn1)" stroke="#7a5aa6" stroke-width="1.4" transform="rotate(-18 64 56)"/>
        <ellipse cx="106" cy="56" rx="30" ry="34" fill="url(#pn1)" stroke="#7a5aa6" stroke-width="1.4" transform="rotate(18 106 56)"/>
        <ellipse cx="52" cy="96" rx="32" ry="26" fill="#ebe0fa" stroke="#8b6ab5" stroke-width="1.4" transform="rotate(-12 52 96)"/>
        <ellipse cx="118" cy="96" rx="32" ry="26" fill="#ebe0fa" stroke="#8b6ab5" stroke-width="1.4" transform="rotate(12 118 96)"/>
        <ellipse cx="85" cy="116" rx="34" ry="30" fill="#f7effd" stroke="#8b6ab5" stroke-width="1.4"/>
        <circle cx="85" cy="90" r="14" fill="#fae08c" stroke="#c99b3b" stroke-width="1.3"/>
      </svg>`
    },
    {
      id: "lavender-sprig",
      name: "Lavender",
      category: "botanical",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 200" fill="none">
        <path d="M76 184 C74 134 78 88 82 28" stroke="#6f826a" stroke-width="2.2" stroke-linecap="round"/>
        <g fill="#c9b6e4" stroke="#8f75b5" stroke-width="1.2">
          <ellipse cx="82" cy="28" rx="6" ry="11"/><ellipse cx="70" cy="44" rx="6" ry="10" transform="rotate(-24 70 44)"/><ellipse cx="92" cy="46" rx="6" ry="10" transform="rotate(24 92 46)"/>
          <ellipse cx="68" cy="64" rx="6.5" ry="11" transform="rotate(-28 68 64)"/><ellipse cx="92" cy="66" rx="6.5" ry="11" transform="rotate(28 92 66)"/>
          <ellipse cx="67" cy="86" rx="7" ry="11" transform="rotate(-24 67 86)"/><ellipse cx="90" cy="88" rx="7" ry="11" transform="rotate(24 90 88)"/>
          <ellipse cx="70" cy="108" rx="6" ry="10" transform="rotate(-18 70 108)"/><ellipse cx="88" cy="110" rx="6" ry="10" transform="rotate(18 88 110)"/>
        </g>
      </svg>`
    },
    {
      id: "gold-olive",
      name: "Gilded Branch",
      category: "botanical",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" fill="none">
        <defs><linearGradient id="go1" x1="0" y1="0" x2="180" y2="180" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#f3dfae"/><stop offset="50%" stop-color="#cfa664"/><stop offset="100%" stop-color="#a87c3b"/></linearGradient></defs>
        <path d="M30 154 C64 120 106 80 148 26" stroke="url(#go1)" stroke-width="2.5" stroke-linecap="round"/>
        <g fill="url(#go1)" fill-opacity="0.35" stroke="url(#go1)" stroke-width="1.6">
          <path d="M58 126 C40 112 34 92 44 82 C58 88 64 106 58 126 Z"/><path d="M74 110 C94 114 112 104 116 90 C100 84 82 94 74 110 Z"/>
          <path d="M90 92 C74 74 72 52 84 44 C98 54 100 74 90 92 Z"/><path d="M108 74 C128 76 146 64 148 50 C132 46 114 58 108 74 Z"/>
          <path d="M126 52 C114 34 118 16 130 14 C140 26 138 40 126 52 Z"/>
        </g>
      </svg>`
    },
    {
      id: "watercolor-peony",
      name: "Silk Peony",
      category: "botanical",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" fill="none">
        <defs><radialGradient id="wp1" cx="45%" cy="40%" r="55%"><stop offset="0%" stop-color="#fff5f7"/><stop offset="55%" stop-color="#f5c6d4"/><stop offset="100%" stop-color="#d4839a"/></radialGradient></defs>
        <circle cx="90" cy="90" r="62" fill="url(#wp1)" fill-opacity="0.55"/>
        <g stroke="#b86b82" stroke-width="1.3" fill="url(#wp1)" fill-opacity="0.72">
          <path d="M90 30 C116 28 142 50 140 82 C138 112 114 134 90 132 C66 134 42 112 40 82 C38 50 64 28 90 30 Z"/>
          <path d="M90 48 C108 46 124 62 122 84 C120 104 104 116 90 116 C76 116 60 104 58 84 C56 62 72 46 90 48 Z"/>
        </g>
        <circle cx="90" cy="86" r="10" fill="#f7e2a8" stroke="#c79e54" stroke-width="1.2"/>
      </svg>`
    },
    {
      id: "fine-fern",
      name: "Botanical Fern",
      category: "botanical",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 190" fill="none">
        <path d="M80 176 C78 122 82 70 80 18" stroke="#53735d" stroke-width="2" stroke-linecap="round"/>
        <g stroke="#53735d" stroke-width="1.5" fill="#bdd4c2" fill-opacity="0.6">
          <path d="M80 42 C66 36 58 28 54 22 C66 24 76 32 80 42 Z"/><path d="M80 42 C94 36 102 28 106 22 C94 24 84 32 80 42 Z"/>
          <path d="M80 68 C60 62 46 52 38 42 C56 44 70 54 80 68 Z"/><path d="M80 68 C100 62 114 52 122 42 C104 44 90 54 80 68 Z"/>
          <path d="M80 96 C56 90 38 78 28 66 C48 68 68 80 80 96 Z"/><path d="M80 96 C104 90 122 78 132 66 C112 68 92 80 80 96 Z"/>
          <path d="M80 126 C58 120 42 110 34 98 C52 100 68 112 80 126 Z"/><path d="M80 126 C102 120 118 110 126 98 C108 100 92 112 80 126 Z"/>
        </g>
      </svg>`
    },
    {
      id: "wild-poppy",
      name: "Coral Poppy",
      category: "botanical",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" fill="none">
        <defs><radialGradient id="po1" cx="50%" cy="45%" r="55%"><stop offset="0%" stop-color="#ffd5c2"/><stop offset="65%" stop-color="#e88a6b"/><stop offset="100%" stop-color="#c95b40"/></radialGradient></defs>
        <path d="M90 166 C92 138 86 116 90 92" stroke="#5b6e56" stroke-width="2.2" stroke-linecap="round"/>
        <g fill="url(#po1)" fill-opacity="0.85" stroke="#b34930" stroke-width="1.3">
          <path d="M90 88 C58 76 38 48 54 32 C72 20 96 42 90 88 Z"/><path d="M90 88 C122 76 142 48 126 32 C108 20 84 42 90 88 Z"/>
          <path d="M90 88 C58 96 44 120 62 130 C80 138 94 114 90 88 Z"/><path d="M90 88 C122 96 136 120 118 130 C100 138 86 114 90 88 Z"/>
        </g>
        <circle cx="90" cy="84" r="11" fill="#3a2520"/>
      </svg>`
    },

    // --- PEARL, SILK & GLASS (9) ---
    {
      id: "silk-bow",
      name: "Silk Ribbon",
      category: "pearl",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 160" fill="none">
        <defs><linearGradient id="sb1" x1="20" y1="20" x2="180" y2="140" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#fff4f7"/><stop offset="48%" stop-color="#f2c4d4"/><stop offset="100%" stop-color="#d58fa6"/></linearGradient></defs>
        <path d="M96 70 C74 102 58 128 46 148 L60 138 L68 148 C78 120 88 94 98 74" fill="url(#sb1)" stroke="#b8728a" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M104 70 C126 102 142 128 154 148 L140 138 L132 148 C122 120 112 94 102 74" fill="url(#sb1)" stroke="#b8728a" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M96 62 C64 20 20 26 24 62 C28 94 64 88 96 68 Z" fill="url(#sb1)" stroke="#b8728a" stroke-width="1.8"/>
        <path d="M104 62 C136 20 180 26 176 62 C172 94 136 88 104 68 Z" fill="url(#sb1)" stroke="#b8728a" stroke-width="1.8"/>
        <ellipse cx="100" cy="66" rx="11" ry="9" fill="#e5a3b8" stroke="#b8728a" stroke-width="1.6"/>
      </svg>`
    },
    {
      id: "organza-bow",
      name: "Organza Bow",
      category: "pearl",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 210" fill="none">
        <defs><linearGradient id="ob1" x1="20" y1="20" x2="160" y2="190" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/><stop offset="50%" stop-color="#dbeafe" stop-opacity="0.72"/><stop offset="100%" stop-color="#c4b5fd" stop-opacity="0.8"/></linearGradient></defs>
        <path d="M86 70 C72 118 64 162 50 198 L68 186 C78 152 84 112 90 74" fill="url(#ob1)" stroke="#8fa6cf" stroke-width="1.5"/>
        <path d="M94 70 C108 118 116 162 130 198 L112 186 C102 152 96 112 90 74" fill="url(#ob1)" stroke="#8fa6cf" stroke-width="1.5"/>
        <path d="M88 64 C54 20 14 28 22 66 C28 92 60 88 88 70 Z" fill="url(#ob1)" stroke="#8fa6cf" stroke-width="1.6"/>
        <path d="M92 64 C126 20 166 28 158 66 C152 92 120 88 92 70 Z" fill="url(#ob1)" stroke="#8fa6cf" stroke-width="1.6"/>
        <circle cx="90" cy="68" r="10" fill="#ffffff" stroke="#8fa6cf" stroke-width="1.5"/>
      </svg>`
    },
    {
      id: "crystal-heart",
      name: "Glass Heart",
      category: "pearl",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 160" fill="none">
        <defs><linearGradient id="gh1" x1="20" y1="20" x2="150" y2="145" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#fff0f6" stop-opacity="0.92"/><stop offset="48%" stop-color="#f5c6e0" stop-opacity="0.78"/><stop offset="100%" stop-color="#bae6fd" stop-opacity="0.86"/></linearGradient></defs>
        <path d="M85 140 C85 140 24 100 24 58 C24 34 42 18 62 18 C74 18 81 26 85 35 C89 26 96 18 108 18 C128 18 146 34 146 58 C146 100 85 140 85 140 Z" fill="url(#gh1)" stroke="#c78ca8" stroke-width="1.6"/>
        <path d="M52 44 C44 50 42 62 46 72" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.88"/>
        <path d="M85 35 L66 76 L85 138 L104 76 Z" fill="rgba(255,255,255,0.28)"/>
      </svg>`
    },
    {
      id: "pearl-locket",
      name: "Pearl Locket",
      category: "pearl",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 190" fill="none">
        <defs><radialGradient id="lk1" cx="38%" cy="34%" r="65%"><stop offset="0%" stop-color="#ffffff"/><stop offset="60%" stop-color="#f6ece0"/><stop offset="100%" stop-color="#d5bfa4"/></radialGradient></defs>
        <path d="M80 14 L80 44" stroke="#c4a068" stroke-width="2" stroke-dasharray="3 4"/>
        <circle cx="80" cy="48" r="7" stroke="#c4a068" stroke-width="2.5"/>
        <ellipse cx="80" cy="112" rx="46" ry="56" fill="url(#lk1)" stroke="#c4a068" stroke-width="3"/>
        <ellipse cx="80" cy="112" rx="34" ry="44" stroke="#c4a068" stroke-width="1.2" stroke-dasharray="3 3"/>
        <path d="M80 92 L84 108 L100 112 L84 116 L80 132 L76 116 L60 112 L76 108 Z" fill="#c4a068"/>
      </svg>`
    },
    {
      id: "star-chain",
      name: "Gold Chain",
      category: "pearl",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 110" fill="none">
        <path d="M12 20 Q110 92 208 20" stroke="#c4a068" stroke-width="1.6" stroke-dasharray="4 4"/>
        <circle cx="56" cy="52" r="5" fill="#f7efe6" stroke="#c4a068" stroke-width="1.2"/>
        <circle cx="164" cy="52" r="5" fill="#f7efe6" stroke="#c4a068" stroke-width="1.2"/>
        <path d="M110 42 L114 60 L132 64 L114 68 L110 86 L106 68 L88 64 L106 60 Z" fill="#f2d694" stroke="#b9904c" stroke-width="1.3"/>
      </svg>`
    },
    {
      id: "pearl-arc",
      name: "Pearl Cluster",
      category: "pearl",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 120" fill="none">
        <defs><radialGradient id="pr1" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#ffffff"/><stop offset="55%" stop-color="#f7efe8"/><stop offset="100%" stop-color="#d5c7be"/></radialGradient></defs>
        <path d="M24 88 Q90 22 156 88" stroke="#d5c7be" stroke-width="1.5" stroke-dasharray="3 4"/>
        <circle cx="34" cy="78" r="10" fill="url(#pr1)"/><circle cx="56" cy="58" r="12" fill="url(#pr1)"/><circle cx="90" cy="46" r="16" fill="url(#pr1)"/><circle cx="124" cy="58" r="12" fill="url(#pr1)"/><circle cx="146" cy="78" r="10" fill="url(#pr1)"/>
      </svg>`
    },
    {
      id: "glass-butterfly",
      name: "Glass Moth",
      category: "pearl",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 160" fill="none">
        <defs><linearGradient id="gb1" x1="20" y1="20" x2="160" y2="140" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.88"/><stop offset="50%" stop-color="#f5d0fe" stop-opacity="0.82"/><stop offset="100%" stop-color="#fef3c7" stop-opacity="0.88"/></linearGradient></defs>
        <path d="M88 74 C60 22 18 28 24 66 C28 90 60 90 88 80 Z" fill="url(#gb1)" stroke="#9b8bb8" stroke-width="1.5"/>
        <path d="M92 74 C120 22 162 28 156 66 C152 90 120 90 92 80 Z" fill="url(#gb1)" stroke="#9b8bb8" stroke-width="1.5"/>
        <path d="M88 82 C62 90 42 120 58 134 C72 146 86 118 88 90 Z" fill="url(#gb1)" stroke="#9b8bb8" stroke-width="1.5"/>
        <path d="M92 82 C118 90 138 120 122 134 C108 146 94 118 92 90 Z" fill="url(#gb1)" stroke="#9b8bb8" stroke-width="1.5"/>
        <line x1="90" y1="54" x2="90" y2="108" stroke="#6c5b8c" stroke-width="3.5" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "dewdrop",
      name: "Crystal Drop",
      category: "pearl",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 160" fill="none">
        <defs><radialGradient id="dd1" cx="35%" cy="35%" r="65%"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.95"/><stop offset="50%" stop-color="#dbeafe" stop-opacity="0.55"/><stop offset="100%" stop-color="#93c5fd" stop-opacity="0.78"/></radialGradient></defs>
        <path d="M70 18 C70 18 116 74 116 104 C116 129 95 148 70 148 C45 148 24 129 24 104 C24 74 70 18 70 18 Z" fill="url(#dd1)" stroke="#93c5fd" stroke-width="1.8"/>
        <ellipse cx="52" cy="94" rx="8" ry="16" fill="#ffffff" opacity="0.85" transform="rotate(-18 52 94)"/>
      </svg>`
    },
    {
      id: "starlight",
      name: "Starlight Dust",
      category: "pearl",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 160" fill="none">
        <path d="M88 18 L94 74 L150 80 L94 86 L88 142 L82 86 L26 80 L82 74 Z" fill="#e8c888" stroke="#b9904c" stroke-width="1.2"/>
        <path d="M138 22 L141 40 L159 43 L141 46 L138 64 L135 46 L117 43 L135 40 Z" fill="#f2c4d4" stroke="#b8728a" stroke-width="1"/>
        <path d="M38 102 L40 116 L54 118 L40 120 L38 134 L36 120 L22 118 L36 116 Z" fill="#c7d8be" stroke="#6f826a" stroke-width="1"/>
      </svg>`
    },

    // --- ARCHIVAL & EDITORIAL (8) ---
    {
      id: "wax-seal",
      name: "Rose Wax Seal",
      category: "archival",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" fill="none">
        <defs><radialGradient id="ws1" cx="38%" cy="34%" r="68%"><stop offset="0%" stop-color="#e9a4b2"/><stop offset="60%" stop-color="#c87483"/><stop offset="100%" stop-color="#9e4d5d"/></radialGradient></defs>
        <path d="M80 14 C104 12 128 24 138 46 C148 68 148 96 134 118 C120 140 94 148 68 144 C42 140 20 122 16 96 C12 70 22 40 42 26 C54 18 66 15 80 14 Z" fill="url(#ws1)"/>
        <circle cx="80" cy="80" r="46" stroke="#f5d0d7" stroke-width="2" fill="rgba(158,77,93,0.28)"/>
        <path d="M80 54 L85 75 L106 80 L85 85 L80 106 L75 85 L54 80 L75 75 Z" fill="#fae6ea"/>
      </svg>`
    },
    {
      id: "gold-clip",
      name: "Gold Clip",
      category: "archival",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 180" fill="none">
        <path d="M40 52 V128 C40 146 80 146 80 128 V42 C80 20 30 20 30 42 V118" stroke="#c4a068" stroke-width="7" stroke-linecap="round" fill="none"/>
        <path d="M40 52 V128 C40 146 80 146 80 128 V42 C80 20 30 20 30 42 V118" stroke="#f7e7c4" stroke-width="2" stroke-linecap="round" fill="none"/>
      </svg>`
    },
    {
      id: "paris-ticket",
      name: "Museum Stub",
      category: "archival",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 105" fill="none">
        <path d="M12 10 H208 V38 A14 14 0 0 0 208 66 V95 H12 V66 A14 14 0 0 0 12 38 Z" fill="#fffaf3" stroke="#c4a068" stroke-width="2"/>
        <line x1="154" y1="14" x2="154" y2="91" stroke="#c4a068" stroke-width="1.4" stroke-dasharray="4 4"/>
        <text x="82" y="46" text-anchor="middle" fill="#3a282d" font-family="Georgia, serif" font-size="18" font-style="italic">Admit One</text>
        <text x="82" y="68" text-anchor="middle" fill="#8c6d75" font-family="monospace" font-size="9" letter-spacing="2">ATELIER GALERIE</text>
        <text x="180" y="56" text-anchor="middle" fill="#c87483" font-family="monospace" font-size="11" font-weight="700">N°26</text>
      </svg>`
    },
    {
      id: "film-tape",
      name: "Portra Tag",
      category: "archival",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 62" fill="none">
        <rect x="6" y="8" width="208" height="46" rx="8" fill="rgba(255,250,245,0.9)" stroke="#d4b89c" stroke-width="1.8"/>
        <text x="110" y="36" text-anchor="middle" fill="#6b5244" font-family="monospace" font-size="13" font-weight="700" letter-spacing="2.5">PORTRA 400 • 36A</text>
      </svg>`
    },
    {
      id: "postmark",
      name: "Paris Postmark",
      category: "archival",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 120" fill="none">
        <circle cx="62" cy="60" r="44" stroke="#6d565e" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="62" cy="60" r="34" stroke="#6d565e" stroke-width="1.2"/>
        <text x="62" y="54" text-anchor="middle" fill="#6d565e" font-family="serif" font-size="13" font-style="italic">ATELIER</text>
        <text x="62" y="72" text-anchor="middle" fill="#6d565e" font-family="monospace" font-size="9" letter-spacing="1.5">NO. 026</text>
        <path d="M112 42 Q132 34 152 42 T192 42 T212 42" stroke="#6d565e" stroke-width="1.6"/>
        <path d="M112 58 Q132 50 152 58 T192 58 T212 58" stroke="#6d565e" stroke-width="1.6"/>
        <path d="M112 74 Q132 66 152 74 T192 74 T212 74" stroke="#6d565e" stroke-width="1.6"/>
      </svg>`
    },
    {
      id: "rice-tape",
      name: "Rice Tape",
      category: "archival",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 68" fill="none">
        <path d="M8 12 L212 8 L206 24 L214 38 L207 58 L10 60 L16 42 L6 26 Z" fill="rgba(243, 232, 218, 0.84)" stroke="rgba(195, 175, 150, 0.7)" stroke-width="1.5"/>
        <path d="M24 34 H196" stroke="rgba(200, 116, 131, 0.35)" stroke-width="1.2" stroke-dasharray="6 6"/>
      </svg>`
    },
    {
      id: "script-note",
      name: "Fleur Script",
      category: "archival",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 80" fill="none">
        <text x="120" y="48" text-anchor="middle" fill="#4a333b" font-family="Georgia, serif" font-size="28" font-style="italic">la vie en fleur</text>
        <path d="M52 60 Q120 68 188 58" stroke="#c87483" stroke-width="1.4" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "celestial-orbit",
      name: "Celestial Orbit",
      category: "archival",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 140" fill="none">
        <ellipse cx="90" cy="70" rx="72" ry="30" stroke="#b9904c" stroke-width="1.4" transform="rotate(-18 90 70)"/>
        <ellipse cx="90" cy="70" rx="54" ry="22" stroke="#c87483" stroke-width="1.1" stroke-dasharray="3 4" transform="rotate(24 90 70)"/>
        <circle cx="90" cy="70" r="14" fill="#f7e4b4" stroke="#b9904c" stroke-width="1.4"/>
      </svg>`
    }
  ];

  window.PETAL_STICKERS = raw.map((item) => ({
    id: item.id,
    name: item.name,
    category: item.category,
    src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(item.svg.trim())}`
  }));
})();
