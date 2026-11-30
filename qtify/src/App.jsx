import React, { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Section from "./components/Section/Section";
import { fetchTopAlbums, fetchNewAlbums } from "./api/api";

function App() {
  const [topAlbums, setTopAlbums] = useState([]);
  const [newAlbums, setNewAlbums] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const topData = await fetchTopAlbums();
      const newData = await fetchNewAlbums();
      setTopAlbums(topData);
      setNewAlbums(newData);
    };
    loadData();
  }, []);

  return (
    <>
      <Navbar searchData={[...topAlbums, ...newAlbums]} />
      <Hero />
      <Section title="Top Albums" data={topAlbums} />
      <Section title="New Albums" data={newAlbums} />
    </>
  );
}

export default App;