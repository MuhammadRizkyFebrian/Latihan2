import Navbar from "../components/Navbar";
import Card from "./components/Card";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="flex justify-center items-center min-h-screen gap-6 bg-gray-100 dark:bg-gray-900">
        <Card title="Komponen 1" description="Ini adalah komponen pertama" />
        <Card title="Komponen 2" description="Ini adalah komponen kedua" />
      </div>
    </>
  );
}
