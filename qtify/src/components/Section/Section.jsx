import React, { useState } from "react";
import Card from "../Card/Card";
import Carousel from "../Carousel/Carousel";
import styles from "./Section.module.css";

function Section({ title, data }) {
  const [isCollapsed, setIsCollapsed] = useState(true);

  const handleToggle = () => {
    setIsCollapsed((prev) => !prev);
  };

  return (
    <div className={styles.section}>
      <div className={styles.header}>
        <h3>{title}</h3>
        <h4 className={styles.toggleText} onClick={handleToggle}>
          {isCollapsed ? "Show All" : "Collapse"}
        </h4>
      </div>
      {data.length === 0 ? (
        <p>Loading...</p>
      ) : isCollapsed ? (
        <Carousel
          data={data}
          renderComponent={(album) => <Card data={album} />}
        />
      ) : (
        <div className={styles.cardsWrapper}>
          {data.map((album) => (
            <Card key={album.id} data={album} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Section;