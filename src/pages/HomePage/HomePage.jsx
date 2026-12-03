import './HomePage.css';
import TopicRecommendations from './components/TopicRecommendations/TopicRecommendations.jsx';
import VideoGrid from './components/VideoGrid/VideoGrid.jsx';
import Sidebar from './components/Sidebar/Sidebar.jsx';
import { useEffect, useState } from 'react';
import { TopicContext } from '../../context/TopicContext';
import { videos } from '../../data/videos.js';

function HomePage() {
  const [filteredVideos, setFilteredVideos] = useState([...videos]);
  const [selectedTopic, setSelectedTopic] = useState('All');

  // Adding states to track scroll behaviour
  const [userScrollDown, setUserScrollDown] = useState(false);
  // Handle the scroll behaviour
  useEffect(
    () => {
      let lastScrollPosition = 0;

      function userScrollDown() {
        const currentScrollPosition = window.scrollY;

        if (currentScrollPosition > lastScrollPosition) {
          setUserScrollDown(true);
        } else {
          setUserScrollDown(false);
        }

        lastScrollPosition = currentScrollPosition;
      }

      window.addEventListener('scroll', userScrollDown);

      /* Cleanup Function that removes the event listener
      after having the currentScrollPosition */
      return () => {
        window.removeEventListener('scroll', userScrollDown);
      };
    },
    [
      /* it's empty (the Effect Runs only once when the component mounts.) */
    ],
  );

  

  function handleTopic(event) {
    // Assign the clickedTopic to get the topic immediately
    const clickedTopic = event.currentTarget.innerText;
    /* Create this new variable to store the value of 
    the selectedTopic and check wether it's All topics
    or just another topic to handle the generation */
    const newTopic = selectedTopic === clickedTopic ? 'All' : clickedTopic;

    /* Give the setter function this clickTopic,
    to prevent it from waiting to press 2 times */
    setSelectedTopic(newTopic);

    if (newTopic === 'All') {
      setFilteredVideos([...videos]);
    } else {
      setFilteredVideos(
        videos.filter((video) => {
          const lowerCaseKeywords = video.keywords.map((keyword) =>
            keyword.toLowerCase(),
          );

          return lowerCaseKeywords.includes(
            newTopic.toLowerCase(),
          ) /* || video.title.includes(clickedTopic.toLowerCase()) */;
        }),
      );
    }
  }

  return (
    <>
      <title>YouTube</title>
      <TopicContext.Provider value={{ selectedTopic, handleTopic }}>
        <TopicRecommendations userScrollDown={userScrollDown} />
      </TopicContext.Provider>
      <Sidebar />
      <VideoGrid videos={filteredVideos} />
    </>
  );
}

export default HomePage;
