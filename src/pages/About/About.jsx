import "./About.css";
import feather from "../../assets/feather.gif";
import puritySeal from "../../assets/purity_seal.webp";

function About() {
  return (
    <div className="about">
      <div className="about-content">
        <div
          className="seal"
          style={{ backgroundImage: `url(${puritySeal})` }}
          aria-hidden="true"
        />

        <img
          src={feather}
          alt=""
          className="feather"
          aria-hidden="true"
        />

        <div className="about-inner">
          <h1>About TableTube</h1>

          <section>
            <p>
              I built TableTube as a course project: a YouTube client for
              people who would rather watch Warhammer and tabletop videos than
              anything else. The categories in the sidebar are fixed searches
              for gaming, entertainment, music and lore, and the search box
              takes anything else.
            </p>
          </section>

          <section>
            <h2>How it works</h2>
            <p>
              Videos come from the YouTube Data API and play in YouTube's own
              embedded player. A video page shows the channel, the comments with
              the most likes, and related videos.
            </p>
          </section>

          <section>
            <h2>Saving the quota</h2>
            <p>
              A free API key gets 10,000 quota units a day, and every search
              costs 100 of them. So the search waits until you stop typing, a
              new search cancels the one still loading, and results are cached
              for 15 minutes. When the quota runs out you get a message saying
              so, and searches that are already cached keep working.
            </p>
          </section>

          <section>
            <h2>Design</h2>
            <p>
              Dark like YouTube at night, with parchment, a purity seal and
              gothic headings taken from the look of Warhammer 40,000.
            </p>
          </section>

          <section>
            <p className="disclaimer">
              TableTube is a fan project and is not affiliated with or endorsed
              by Games Workshop or YouTube. Warhammer and Warhammer 40,000 are
              trademarks of Games Workshop.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default About;
