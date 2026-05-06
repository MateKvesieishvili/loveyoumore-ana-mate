import april5_2026Image1 from "../assets/images/5.04.2026/image1.jpg"
import april5_2026Image2 from "../assets/images/5.04.2026/image2.jpg"
import april5_2026Image3 from "../assets/images/5.04.2026/image3.jpg"
import april5_2026Image4 from "../assets/images/5.04.2026/image4.jpg"
import april5_2026Image5 from "../assets/images/5.04.2026/image5.jpg"

import april26_2026Image1 from "../assets/images/26.04.2026/image1.jpg"
import april26_2026Image2 from "../assets/images/26.04.2026/image2.jpg"
import april26_2026Image3 from "../assets/images/26.04.2026/image3.jpg"
import april26_2026Image4 from "../assets/images/26.04.2026/image4.jpg"
import april26_2026Image5 from "../assets/images/26.04.2026/image5.png"
import april26_2026Image6 from "../assets/images/26.04.2026/image6.png"
import april26_2026Image7 from "../assets/images/26.04.2026/image7.jpg"
import april26_2026Image8 from "../assets/images/26.04.2026/image8.jpg"
import april26_2026Image9 from "../assets/images/26.04.2026/image9.jpg"
import april26_2026Image10 from "../assets/images/26.04.2026/image10.jpg"
import april26_2026Image11 from "../assets/images/26.04.2026/image11.jpg"






export interface Photo {
  id: string;
  src: string;
  caption?: string;
  rotation: number;
}

export interface Moment {
  id: string;
  title: string;
  date: string; // ISO date string for sorting
  coverPhoto: string;
  photos: Photo[];
}

export const moments: Moment[] = [
  {
    id: 'april-2026',
    title: 'First Date',
    date: '2026-04-05', // Fixed format for better sorting
    coverPhoto: april5_2026Image2,
    photos: [
      { id: 'a1', src: april5_2026Image1, caption: 'Lillies and Photobooth', rotation: -2.1 },
      { id: 'a2', src: april5_2026Image2, rotation: 1.8 },
      { id: 'a3', src: april5_2026Image3, caption: 'Photobooth', rotation: -1.3 },
      { id: 'a4', src: april5_2026Image4, rotation: 2.4 },
      { id: 'a5', src: april5_2026Image5, rotation: -0.9 },
    ],
  },
  {
    id: 'second-date-april-2026',
    title: 'Second Date',
    date: '2026-04-26',
    coverPhoto: april26_2026Image7, 
    photos: [
      { id: 'b1', src: april26_2026Image1, rotation: 1.2 },
      { id: 'b2', src: april26_2026Image2, rotation: -2.5 },
      { id: 'b3', src: april26_2026Image3, rotation: 3.1 },
      { id: 'b4', src: april26_2026Image4, rotation: -1.8 },
      { id: 'b5', src: april26_2026Image5, rotation: 2.2 },
      { id: 'b6', src: april26_2026Image6, rotation: -3.0 },
      { id: 'b7', src: april26_2026Image7, rotation: 1.5 },
      { id: 'b8', src: april26_2026Image8, rotation: -0.7 },
      { id: 'b9', src: april26_2026Image9, rotation: 2.8 },
      { id: 'b10', src: april26_2026Image10, rotation: -1.2 },
      { id: 'b11', src: april26_2026Image11, rotation: 0.9 },
    ],
  },
];

// Sorted newest first
export const sortedMoments = [...moments].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
);
