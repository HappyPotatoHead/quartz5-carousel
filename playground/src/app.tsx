import ProfileCarousel from "./components/Carousel";

const slides = [
  {
    image: "/images/meh.jpg",
    title: "A little about me",
    description: "Somewhere between curiosity and chaos.",
  },
  {
    image: "/images/frieren_look_back.png",
    title: "Another moment",
    description: "A little description about this picture.",
  },
  {
    image: "/images/vertical.png",
    title: "Somewhere else",
    description: "A place worth remembering.",
  },
];

export function App() {
  return (
    <main style={{ maxWidth: "320px", margin: "60px auto" }}>
      <h2>My little corner</h2>
      <ProfileCarousel slides={slides} />
    </main>
  );
}
