
const frozavikProject = {
  "title": "FROZAVIK - Arctic Lingonberry",
  "type": "Motion Graphics / Concept Commercial",
  "year": "2026",
  "video": "/videos/frozavik-commercial.mp4",
  "poster": "/images/frozavik-poster.png",
  "description": "A 15-second conceptual beverage commercial inspired by Arctic landscapes and Scandinavian visual design. Featuring product compositing, particle effects, animated condensation, typography, and cinematic sound design.",
  "duration": "15 seconds",
  "resolution": "1920 x 1080",
  "frameRate": "24 fps",
  "tools": [
    "AI-Assisted Design",
    "Adobe Photoshop",
    "Adobe After Effects",
    "Adobe Media Encoder",
    "Particle Playground",
    "Expressions",
    "Luma Mattes",
    "Trim Paths",
    "Sound Design"
  ],
  "credit": "Personal concept project featuring AI-assisted visual and audio assets, compositing, animation, and audio mixing."
};

const aegisProject = {
  "title": "AEGIS - Plasma Shield",
  "type": "3D Visualization / Motion Graphics",
  "year": "2027",
  "video": "/videos/aegis-plasma-shield-web.mp4",
  "description": "An original futuristic defense shield modeled from scratch in Blender and animated in Adobe After Effects. Featuring textured metallic armor, procedural plasma energy, embers, cinematic lighting, camera movement, and reflective glass compositing.",
  "duration": "15 seconds",
  "resolution": "1920 x 1080",
  "frameRate": "24 fps",
  "tools": [
    "Blender",
    "Adobe After Effects",
    "Adobe Media Encoder",
    "3D Modeling",
    "UV Mapping",
    "PBR Materials",
    "Texture Baking",
    "GLB Export",
    "Advanced 3D",
    "Particle Effects",
    "JavaScript Expressions",
    "Cinematic Lighting",
    "Compositing",
    "Sound Design"
  ],
  "credit": "Original personal concept project. Custom shield modeling and texturing in Blender, animation and compositing in After Effects, and AI-assisted sound design."
};

export const skills = [
  {
    slug: "web-design",
    icon: "▣",
    title: "Web & UX/UI Design",
    subtitle: "Designing experiences that put people first.",
    description:
      "I create user-centered digital experiences through research, wireframing, prototyping, and responsive interface design.",
    tools: ["Figma", "React", "HTML", "CSS", "UX Research"],
    projects: ["Venex", "Yosemite Go", "Garden Creamery"]
  },
  {
    slug: "programming",
    icon: "⌘",
    title: "Programming & AI",
    subtitle: "Connecting creative ideas with functional code.",
    description:
      "I develop interactive applications and full-stack systems, combining front-end engineering, backend development, and AI-assisted workflows.",
    tools: ["JavaScript", "Node.js", "Express", "Python", "React"],
    projects: ["SignaVi Studio", "Venex"]
  },
  {
    slug: "3d",
    icon: "⬡",
    title: "3D & Interactive",
    subtitle: "Creating interactive worlds and environments.",
    description:
      "I explore three-dimensional design, real-time environments, and interactive gameplay systems.",
    tools: ["Blender", "Unreal Engine", "Unity"],
    projects: ["Unreal Engine Gameplay Systems"],
    featuredProjects: [aegisProject]
  },
  {
    slug: "digital",
    icon: "◎",
    title: "Digital Design",
    subtitle: "Building visual identities and digital systems.",
    description:
      "I combine graphic design, typography, branding, and digital media to create cohesive visual experiences.",
    tools: ["Illustrator", "Photoshop", "InDesign", "Figma"],
    projects: ["Play Octopus", "Plenty Market"]
  },
  {
    slug: "motion",
    icon: "▶",
    title: "Motion & Video",
    subtitle: "Bringing visual stories to life through movement.",
    description:
      "I create motion graphics, video edits, and animated visual experiences that communicate ideas through timing and storytelling.",
    tools: ["After Effects", "Premiere Pro", "Motion Graphics"],
    projects: ["Roller Coaster Motion Project"],
    featuredProjects: [frozavikProject, aegisProject]
  }
];
