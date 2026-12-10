export interface StudioProject {
  slug: string;
  index: string;
  year: string;
  verified: boolean;
  geometryType: "living-bust" | "cyber-torus" | "orbital-rig";
  coverImage: string;
  gallery: { url: string; altEn: string; altAz: string }[];
  externalUrl: string;
  tools: string[];
  en: {
    title: string;
    category: string;
    summary: string;
  };
  az: {
    title: string;
    category: string;
    summary: string;
  };
}

export const STUDIO_PROJECTS: StudioProject[] = [
  {
    slug: "cinematic-motel-night-scene",
    index: "01",
    year: "2026",
    verified: true,
    geometryType: "living-bust",
    coverImage:
      "https://cdnb.artstation.com/p/assets/images/images/103/204/697/large/nurten-osmanova-asset.webp?1791953081",
    gallery: [
      {
        url: "https://cdnb.artstation.com/p/assets/images/images/103/204/697/large/nurten-osmanova-asset.webp?1791953081",
        altEn: "1980s Retro Motel night scene with vintage gullwing car and wet asphalt reflections",
        altAz: "1980-ci illər Retro Motel gecə səhnəsi, klassik avtomobil və yaş asfalt əksləri",
      },
      {
        url: "https://cdnb.artstation.com/p/assets/images/images/103/204/699/large/nurten-osmanova-asset.webp?1791953089",
        altEn: "Wide cinematic composition with foreground character setup facing the motel",
        altAz: "Ön planda personaj ilə motel səhnəsinin geniş kinematoqrafik kompozisiyası",
      },
      {
        url: "https://cdna.artstation.com/p/assets/images/images/103/204/700/large/nurten-osmanova-asset.jpg?1791953096",
        altEn: "Noir monochrome color grade with glowing red neon MOTEL sign",
        altAz: "Qırmızı neon MOTEL lövhəsi ilə noir monoxrom rəng tonlaması",
      },
      {
        url: "https://cdnb.artstation.com/p/assets/images/images/103/204/701/large/nurten-osmanova-asset.webp?1791953100",
        altEn: "Close framing of the hard-surface gullwing vehicle and motel walkway",
        altAz: "Hard-surface avtomobil və motel dəhlizinin yaxın kadrı",
      },
    ],
    externalUrl: "https://osmlyo.artstation.com/projects/b00azE",
    tools: ["Blender", "Cycles", "Hard Surface", "Lighting"],
    en: {
      title: "Cinematic Motel Night Scene",
      category: "Retro Environment & Character Setup",
      summary:
        "1980s retro game environment and cinematic night scene blending thriller atmosphere, hard-surface vehicle modeling, neon lighting, and procedural shading in Blender.",
    },
    az: {
      title: "Kinematoqrafik Motel Gecə Səhnəsi",
      category: "Retro Mühit və Personaj Səhnəsi",
      summary:
        "Blender-də hazırlanmış 1980-ci illər retro oyun mühiti — triller atmosferi, hard-surface avtomobil modelləşdirməsi, neon işıqlandırma və prosedural şeydinq.",
    },
  },
  {
    slug: "retro-sony-walkman",
    index: "02",
    year: "2026",
    verified: true,
    geometryType: "cyber-torus",
    coverImage:
      "https://cdna.artstation.com/p/assets/images/images/103/204/218/large/nurten-osmanova-asset.webp?1791951117",
    gallery: [
      {
        url: "https://cdna.artstation.com/p/assets/images/images/103/204/218/large/nurten-osmanova-asset.webp?1791951117",
        altEn: "Front 3/4 studio render of weathered 1980s Sony Walkman 3D asset",
        altAz: "1980-ci illər Sony Walkman 3D modelinin ön 3/4 studio renderi",
      },
      {
        url: "https://cdnb.artstation.com/p/assets/images/images/103/204/219/large/nurten-osmanova-asset.webp?1791951120",
        altEn: "Back 3/4 view showing embossed STEREO housing, battery door, and surface wear",
        altAz: "STEREO yazısı, batareya qapağı və səth köhnəlməsi ilə arxa 3/4 görünüş",
      },
    ],
    externalUrl: "https://osmlyo.artstation.com/projects/Y88aqb",
    tools: ["Blender", "Hard Surface", "Texturing"],
    en: {
      title: "1980s Retro Sony Walkman",
      category: "Hard Surface 3D Asset",
      summary:
        "Detailed hard-surface 3D prop modeled, textured, and lit in Blender with weathered metallic surfaces and tactile edge wear.",
    },
    az: {
      title: "1980-ci illər Retro Sony Walkman",
      category: "Hard Surface 3D Obyekt",
      summary:
        "Blender-də modelləşdirilmiş, köhnəlmiş metal səthlər və realistik teksturalarla hazırlanmış detallı hard-surface 3D obyekt.",
    },
  },
];

export const VERIFIED_SKILLS = [
  { id: "blender", en: "Blender", az: "Blender" },
  { id: "3d-modeling", en: "3D Modeling", az: "3D Modelləşdirmə" },
  { id: "environment-art", en: "Environment Art", az: "Mühit Dizaynı" },
  { id: "hard-surface", en: "Hard Surface Modeling", az: "Hard Surface" },
  { id: "lighting", en: "Lighting & Composition", az: "İşıqlandırma və Kompozisiya" },
  { id: "texturing", en: "Texturing", az: "Teksturalaşdırma" },
  { id: "cycles-eevee", en: "Cycles / Eevee", az: "Cycles / Eevee" },
  { id: "character-animation", en: "Character Animation", az: "Personaj Animasiyası" },
  { id: "photoshop", en: "Adobe Photoshop", az: "Adobe Photoshop" },
  { id: "computer-graphics", en: "Computer Graphics", az: "Kompüter Qrafikası" },
];
