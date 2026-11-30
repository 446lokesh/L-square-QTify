import React, { useEffect, useState } from "react";
import Card from "../Card/Card";
import Carousel from "../Carousel/Carousel";
import Filters from "../Filters/Filters";
import styles from "./Section.module.css";

function Section({ title, data, filterSource, type = "album" }) {
  const [filters, setFilters] = useState([{ key: "all", label: "All" }]);
  const [selectedFilterIndex, setSelectedFilterIndex] = useState(0);
  const [isCollapsed, setIsCollapsed] = useState(true);

  useEffect(() => {
    if (filterSource) {
      filterSource().then((response) => {
        const { data: genreData } = response;
        if (genreData) {
          setFilters([{ key: "all", label: "All" }, ...genreData]);
        }
      });
    }
  }, [filterSource]);

  const showFilters = filters.length > 1;
  const cardsToRender = data.filter((card) =>
    showFilters && selectedFilterIndex !== 0
      ? card.genre.key === filters[selectedFilterIndex].key
      : true
  );

  const handleToggle = () => {
    setIsCollapsed((prev) => !prev);
  };

  return (
    <div className={styles.section}>
      <div className={styles.header}>
        <h3>{title}</h3>
        {type !== "song" && (
          <h4 className={styles.toggleText} onClick={handleToggle}>
            {isCollapsed ? "Show All" : "Collapse"}
          </h4>
        )}
      </div>

      {showFilters && (
        <div className={styles.filterWrapper}>
          <Filters
            filters={filters}
            selectedFilterIndex={selectedFilterIndex}
            setSelectedFilterIndex={setSelectedFilterIndex}
          />
        </div>
      )}

      {data.length === 0 ? (
        <p>Loading...</p>
      ) : isCollapsed || type === "song" ? (
        <Carousel
          data={cardsToRender}
          renderComponent={(item) => <Card data={item} type={type} />}
        />
      ) : (
        <div className={styles.cardsWrapper}>
          {cardsToRender.map((item) => (
            <Card key={item.id} data={item} type={type} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Section;