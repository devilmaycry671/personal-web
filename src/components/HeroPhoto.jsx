import React from "react";
import heroPortrait from "../assets/hero-portrait.png";

function HeroPhoto() {
  return (
    <div className="industrial-photo-panel relative w-full overflow-hidden border border-white/65">
      <div className="industrial-photo-shell">
        <img
          src={heroPortrait}
          alt="Black and white portrait with chalkboard mathematics"
          className="industrial-photo absolute inset-0 h-full w-full"
        />
        <div className="industrial-photo-dots absolute inset-0" />
        <div className="industrial-photo-fade absolute inset-0" />
        <div className="industrial-photo-overlay absolute inset-0" />
      </div>
    </div>
  );
}

export default HeroPhoto;
