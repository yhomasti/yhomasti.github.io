import PreviewVideo from './PreviewVideo';

const base = import.meta.env.BASE_URL;

function Animation() {
  return (
    <section id="art">
      <p className="section__text__p1">Check out my...</p>
      <h1 className="title">Animation Portfolio</h1>

      {/* Demo Reel 
        <div className="demo-reel-container">
        <div className="details-container color-container">
            <div className="article-container">
            <a href={`${base}3d_animations/demo_reel.html`}>
                <video className="project-video" autoPlay loop muted playsInline>
                <source src={`${base}assets/3D/DemoReelBleh.mp4`} type="video/mp4" />
                </video>
            </a>
            </div>
            <h2 className="experience-sub-title">3D Animation Demo Reel</h2>
            <p className="project-skills">Maya 2025, Blender</p>
            <div className="btn-container">
            <button 
                className="btn btn-color-2 project-btn"
                onClick={() => window.location.href = `${base}3d_animations/demo_reel.html`}
            >
                View Project
            </button>
            </div>
        </div>
        </div>
      */}

      {/* Individual Projects */}
      <div className="experience-details-container">
        <div className="art-containers">

          <AnimationCard
            title='YOASOBI - "Idol" Concert'
            skills="Maya 2027, Marvelous Designer, Arnold"
            videoSrc={`${base}assets/3D/anim3folder/yoasobi_concert_cloth/Anim3_ThomasYi_Cloth_YOASOBI_Concert_web.mp4`}
            link={`${base}3d_animations/yoasobi_idol.html`}
          />
            
          <AnimationCard
            title="Fire That Thing!"
            skills="Maya 2025"
            videoSrc={`${base}assets/3D/FireThatThing.mp4`}
            link={`${base}3d_animations/fireThatThing.html`}
          />

          <AnimationCard
            title="Rigid Body Simulation"
            skills="Maya 2027"
            videoSrc={`${base}assets/3D/Animation3_RigidBodies_ThomasYi.mp4`}
            link={`${base}3d_animations/rigid_bodies.html`}
          />

          <AnimationCard
            title="24 Hour Animation Contest 2025"
            skills="Blender"
            videoSrc={`${base}assets/3D/049 - 301Boats - 24 HOURS Animation Contest for Students 2025 - 24HOURS Animation Contest for Students (1080p, h264, youtube).mp4`}
            link={`${base}3d_animations/24Hour2025.html`}
          />

          {/*
          <AnimationCard
            title="11 Second Club May"
            skills="Maya 2025"
            videoSrc="/assets/3D/11 Second Club May FINAL FULL QUALITY.mp4"
            link="/3d_animations/11secondmay.html"
          />
          */}

          <AnimationCard
            title='"An Early April Morning"'
            skills="Maya 2025, Substance Painter, Photoshop"
            videoSrc={`${base}assets/3D/Thomas Yi - Animation 1 Final RERENDER.mp4`}
            link={`${base}3d_animations/anim1.html`}
          />
            
          {/*
          <AnimationCard
            title="11 Second Club - March"
            skills="Maya 2025"
            videoSrc="/assets/3D/11SecondClubMarchFINAL.mp4"
            link="/3d_animations/childhoodmisconception.html"
          />
          */}

          {/*
          <AnimationCard
            title="AlcoholiCat"
            skills="Blender"
            videoSrc="/assets/3D/UnstableDrunkCatFilm.mp4"
            link="/3d_animations/unstablecat.html"
          />
          */}

          <AnimationCard
            title='"Aerial Anarchy"'
            skills="Maya 2025, After Effects, Audition"
            videoSrc={`${base}assets/3D/Talent Show COMPRESSED.mp4`}
            link={`${base}3d_animations/aerialanarchy.html`}
          />
        </div>
      </div>
    </section>
  );
}

//reusable animation card component; preview plays only while on screen
function AnimationCard({ title, skills, videoSrc, link }) {
  return (
    <div className="details-container color-container">
      <div className="article-container">
        <a href={link}>
          <PreviewVideo src={videoSrc} />
        </a>
      </div>
      <h2 className="experience-sub-title">{title}</h2>
      <p className="project-skills">{skills}</p>
      <div className="btn-container">
        <button 
          className="btn btn-color-2 project-btn"
          onClick={() => window.location.href = link}
        >
          View Project
        </button>
      </div>
    </div>
  );
}

export default Animation;