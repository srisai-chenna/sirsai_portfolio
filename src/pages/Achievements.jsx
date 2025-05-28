import CertificationCard from '../components/Achievements/CertificationCard';
import './Achievements.css';
import rpa from '../assets/rpa.jpg';
import salesfai from '../assets/salesfai.jpg';
const Achievements = () => {
  const certifications = [
    {
      image: 'https://images.credly.com/size/680x680/images/00634f82-b07f-4bbd-a6bb-53de397fc3a6/image.png',
      name: 'AWS Certified Cloud Practitioner ',
      url: 'https://www.credly.com/badges/6f70b1e3-b2c7-4820-a4ed-9d1172e9b167/linked_in?t=shpgm4',
    },
    {
      image: 'https://images.credly.com/size/680x680/images/ae7dd2bd-1d04-43d9-b148-1ef79ec45129/image.png',
      name: 'Red Hat Certified Enterprise Application Developer',
      url: 'https://www.credly.com/badges/0835f399-b8e8-465a-8cd2-aa66eefd1d3f/print',
    },
    {
      image: rpa,
      name: 'RPA Professional (Automation 360)',
      url: '#',
    },
    {
      image: "https://leetcode.com/static/images/badges/2022/gif/2022-annual-50.gif",
      name: "Leetcode 50days",
      url: 'https://leetcode.com/u/srisai_chenna/',
    },
    {
      image: "https://drm.file.force.com/servlet/servlet.ImageServer?id=0153k00000BEqgH&oid=00DF0000000gZsu&lastMod=1693557495000",
      name: "Salesforce AI Associate",
      url: 'https://trailhead.salesforce.com/en/credentials/certification-detail-print/?searchString=9IXflylMVMT9D6b/e2WSHHvYGXJZeh09r4p4FlI5bl8ttFIyoQBTegA9xuuLCqKq',
    },
    // Add more certifications as needed
  ];

  return (
    <div className="achievements-container">
      <section className="certifications-section">
        <h2>Certifications</h2>
        <div className="certifications-grid">
          {certifications.map((cert, index) => (
            <CertificationCard key={index} {...cert} />
          ))}
        </div>
      </section>

      <section className="publication-section">
        <h2>Publications</h2>
        <div className="publication-card">
          <h3>Hybrid Stock Market Prediction Using NLP</h3>
          {/* <p>Published in International Journal of Computer Science</p> */}
          <p className="publication-description">
          Predicting the stock market with accuracy is still an interesting but difficult problem. Conventional approaches, which purely take into consideration past prices and technical indicators, typically don't work effectively. This study extends a novel hybrid approach for enhancing prediction accuracy by integrating sentiment analysis of financial news, natural language processing (NLP), and historical pattern matching. The model utilizing Natural Language Processing (NLP) classifies news articles into positive, negative, or neutral categories based on their content. Then it searches for corresponding candlestick patterns and sentiment patterns in a historical database....
          </p>
          <a href="#" className="publication-link">Read Publication</a>
        </div>
      </section>
    </div>
  );
};

export default Achievements;