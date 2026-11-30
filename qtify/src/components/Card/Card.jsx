import React from "react";
import { Chip } from "@mui/material";
import styles from "./Card.module.css";

function Card({ data, type = "album" }) {
  const { image, follows, likes, title } = data;

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <img src={image} alt={title} loading="lazy" />
        <div className={styles.banner}>
          <Chip
            label={type === "song" ? `${likes} Likes` : `${follows} Follows`}
            size="small"
            className={styles.chip}
          />
        </div>
      </div>
      <div className={styles.titleWrapper}>
        <p>{title}</p>
      </div>
    </div>
  );
}

export default Card;