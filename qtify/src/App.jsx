import React, { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Section from "./components/Section/Section";
import {
  fetchTopAlbums,
  fetchNewAlbums,
  fetchSongs,
  fetchGenres,
} from "./api/api";

function App() {
  const [topAlbums, setTopAlbums] = useState([]);
  const [newAlbums, setNewAlbums] = useState([]);
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const [topData, newData, songsData] = await Promise.all([
        fetchTopAlbums(),
        fetchNewAlbums(),
        fetchSongs(),
      ]);
      setTopAlbums(topData);
      setNewAlbums(newData);
      setSongs(songsData);
    };
    loadData();
  }, []);

  return (
    <>
      <Navbar searchData={[...topAlbums, ...newAlbums]} />
      <Hero />
      <Section title="Top Albums" data={topAlbums} type="album" />
      <Section title="New Albums" data={newAlbums} type="album" />
      <Section
        title="Songs"
        data={songs}
        filterSource={fetchGenres}
        type="song"
      />
    </>
  );
}

export default App;