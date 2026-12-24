import PhotoGrid from "./Lightbox";
import { galleryPhotos } from "./data/photos";
import { Page, PageBanner } from "./shared";
import "./GalleryPage.css";

function Our_Gallery() {
  return (
    <Page>
      <PageBanner title="Gallery" photo="img-1873" position="50% 38%" />
      <section className="gallery-all" aria-labelledby="gallery-h">
        <div className="wrap">
          <div className="head" data-show>
            <h2 id="gallery-h">Captured Moments</h2>
            <p>Visual Journey</p>
          </div>
          <PhotoGrid photos={galleryPhotos} className="gallery-wall" sizes="(max-width: 700px) 50vw, 300px" />
        </div>
      </section>
    </Page>
  );
}

export default Our_Gallery;
