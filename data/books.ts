import type { StaticImageData } from "next/image";

import cover1 from "@/assets/book-covers/1.jpg";
import cover2 from "@/assets/book-covers/2.jpg";
import cover3 from "@/assets/book-covers/3.jpg";
import cover4 from "@/assets/book-covers/4.webp";
import cover5 from "@/assets/book-covers/5.jpg";
import cover6 from "@/assets/book-covers/6.webp";
import cover7 from "@/assets/book-covers/7.jpg";
import cover8 from "@/assets/book-covers/8.jpg";
import cover9 from "@/assets/book-covers/9.jpg";
import cover10 from "@/assets/book-covers/10.jpg";

export type TBook = {
  id: number
  title: string
  subtitle?: string
  author: string
  cover: {
    background: string
    image?: StaticImageData
    color?: string
    height: number
    width: number
    thickness: number
  }
}

export const BOOKS = [
  {
    id: 1,
    title: "The Engineering Executive's Primer",
    subtitle: "Impactful Technical Leadership",
    author: "Will Larson",
    cover: {
      background: "#f2f3f5",
      image: cover1,
      height: 23.3,
      width: 16.6,
      thickness: 2,
    }
  }, {
    id: 2,
    title: "Designing Data-Intensive Applications",
    subtitle: "The Big Ideas Behind Reliable, Scalable, and Maintainable Systems",
    author: "Martin Kleppmann & Chris Riccomini",
    cover: {
      background: "#ffffff",
      image: cover2,
      height: 23.4,
      width: 16.3,
      thickness: 3,
    }
  }, {
    id: 3,
    title: "The Manager’s Path",
    author: "Camille Fournier",
    cover: {
      background: "#0083cb",
      image: cover3,
      color: "#ffffff",
      height: 21,
      width: 14,
      thickness: 2.1,
    }
  }, {
    id: 4,
    title: "Team Topologies",
    author: "Matthew Skelton & Manuel Pais",
    cover: {
      background: "#ffffff",
      image: cover4,
      height: 23.4,
      width: 16.4,
      thickness: 1.3,
    }
  }, {
    id: 5,
    title: "Grid systems in graphic design",
    subtitle: "A visual communication manual for graphic designers, typographers and three dimensional designers",
    author: "Josef Müller-Brockmann",
    cover: {
      background: "#ff4a18",
      image: cover5,
      height: 31.3,
      width: 23.9,
      thickness: 2.1,
    }
  }, {
    id: 6,
    title: "Design Thinking Guide",
    subtitle: "How to Use Design Thinking in Business ",
    author: "Beata Michalska-Dominiak & Piotr Grocholiński",
    cover: {
      background: "#feed02",
      image: cover6,
      height: 19,
      width: 23.9,
      thickness: 1.1,
    }
  }, {
    id: 7,
    title: "Getting Things Done",
    author: "David Allen",
    cover: {
      background: "#ffffff",
      image: cover7,
      height: 20.7,
      width: 14.1,
      thickness: 2,
    }
  }, {
    id: 8,
    title: "Logo Design Love",
    subtitle: "A Guide to Creating Iconic Brand Identities",
    author: "David Airey",
    cover: {
      background: "#000000",
      image: cover8,
      color: "#fefefe",
      height: 23.5,
      width: 18,
      thickness: 1.4,
    }
  }, {
    id: 9,
    title: "Structuring Design",
    subtitle: "Graphic Grids in Theory and Practice",
    author: "Ulysses Voelker",
    cover: {
      background: "#fafafa",
      image: cover9,
      color: "#e64f43",
      height: 25.7,
      width: 18.2,
      thickness: 2.3,
    }
  }, {
    id: 10,
    title: "Accelerate",
    subtitle: "The Science of Lean Software and DevOps",
    author: "Gene Kim, Jez Humble & Nicole Forsgren",
    cover: {
      background: "#484848",
      image: cover10,
      color: "#fff",
      height: 23.1,
      width: 15,
      thickness: 2.3,
    }
  },
] satisfies TBook[];