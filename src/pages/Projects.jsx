import ProjectCard from '../components/Projects/ProjectCard';
import './Projects.css';
// import jewelmatch from './jewelmatch.gif';
// import agro from './agriinsght.gif';
const Projects = () => {
  const projects = [
    {
      id:0,
      image: '../assets/Travel_Tourism_&_Hospitality_Image.png',
      name: 'Travel Tourism and Hospitality',
      description: 'Developed a user-friendly travel and tourism system with streamlined booking management. Built a robust Spring Boot backend integrated with MySQL for efficient data handling. Enabled real-time booking updates and secure payment processing.',
      tags: ['HTML','CSS','SpringBoot','MySQL'],
      githubUrl: 'https://github.com/RAJIVHANDSOME/AgriFE',
    },
    {
      id:1,
      image: "{agro}",
      name: 'Health and Life Insurance Management System',
      description: 'Developed a full-stack Health and Life Insurance Management System using Django and MongoDB for efficient data handling. Streamlined policy, client, and claims management with real-time validation, automated renewals, and an intuitive analytics dashboard.',
      tags: ['Django','MongoDB','HTML','CSS'],
      githubUrl: 'https://github.com/RAJIVHANDSOME/JewelleryApp',
    },
    // {
    //   id:2,
    //   image: 'https://saibhagavan.netlify.app/img/ezgif.com-animated-gif-maker.gif',
    //   name: 'DealsBlendr',
    //   description: 'This DealsBlendr application is built using ReactJs and Spring framework. It is useful for users who are searching for better prices of electronic devices.',
    //   tags: ["Java","SpringBoot","ReactJS","MongoDB"],
    //   githubUrl: 'https://github.com/bhagavan12/mongo_clone',
    // },
    // {
    //   id:3,
    //   image: 'https://saibhagavan.netlify.app/img/ezgif.com-animated-gif-maker.gif',
    //   name: 'Stock Tracker App',
    //   description: 'StockTracker app using the Finnhub API to fetch real-time stock data and a portfolio tracker for managing investments. The app helps users track their stocks, monitor market trends, and manage their portfolios efficiently.',
    //   tags: ["ReactJS","SpringBoot","MongoDB","Css"],
    //   githubUrl: 'https://github.com/bhagavan12/stocktracker',
    // }
  ];

  return (
    <div className="projects-container">
      <h2>My Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </div>
  );
};

export default Projects;