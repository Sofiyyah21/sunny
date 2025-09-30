import React from 'react';

// desktop & mobile gallery images
import gallery1mobile from "../assets/images/mobile/image-gallery-milkbottles.jpg";
import gallery1Desktop from "../assets/images/desktop/image-gallery-milkbottles.jpg";
import gallery2mobile from "../assets/images/mobile/image-gallery-orange.jpg";
import gallery2Desktop from "../assets/images/desktop/image-gallery-orange.jpg";
import gallery3mobile from "../assets/images/mobile/image-gallery-cone.jpg";
import gallery3Desktop from "../assets/images/desktop/image-gallery-cone.jpg";
import gallery4mobile from "../assets/images/mobile/image-gallery-sugar-cubes.jpg";
import gallery4Desktop from "../assets/images/desktop/image-gallery-sugarcubes.jpg";

const Gallery = () => {
  return (
    <section className="gallery">
        <div className="gallery-item">
            <picture>
                <source media="(max-width: 768px)" srcSet={gallery1mobile} />
                <source media="(min-width: 769px)" srcSet={gallery1Desktop} />
                <img src={gallery1Desktop} alt="Milk bottles" />
            </picture>
        </div>
        <div className="gallery-item">
            <picture>
                <source media="(max-width: 768px)" srcSet={gallery2mobile} />
                <source media="(min-width: 769px)" srcSet={gallery2Desktop} />
                <img src={gallery2Desktop} alt="Orange" />
            </picture>
        </div>
        <div className="gallery-item">
            <picture>
                <source media="(max-width: 768px)" srcSet={gallery3mobile} />
                <source media="(min-width: 769px)" srcSet={gallery3Desktop} />
                <img src={gallery3Desktop} alt="Ice cream cone" />
            </picture>
        </div>
        <div className="gallery-item">
            <picture>
                <source media="(max-width: 768px)" srcSet={gallery4mobile} />
                <source media="(min-width: 769px)" srcSet={gallery4Desktop} />
                <img src={gallery4Desktop} alt="Sugar cubes" />
            </picture>
        </div>
    </section>
  );
};

export default Gallery;