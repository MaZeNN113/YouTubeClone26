import { BrowserRouter as Router, Routes, Route } from 'react-router';
import HomePage from './pages/HomePage/HomePage';
import WatchPage from './pages/WatchPage/WatchPage';
import Header from './pages/HomePage/components/Header/Header';
import { videos } from './data/videos';
import { useEffect, useState } from 'react';

function App() {
  const [filteredVideos, setFilteredVideos] = useState([...videos]);
  const [, /* searchQuery */ setSearchQuery] = useState('');
  const [draftQuery, setDraftQuery] = useState('');
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  function toggleTheme() {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  }

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('theme', theme);
  }, [theme]);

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

  function handleInput(event) {
    setDraftQuery(event.target.value);
  }

  function searchVideos() {
    // give the searchQuery setter function the draftQuery,
    // so it can have the last value after typing
    setSearchQuery(draftQuery);

    // Create the newSearch to take the draftQuery directly
    // rather than the searchQuery variable, to prevent misleading
    // and to make the videos load directly with the correct value
    const newSearch = draftQuery.trim().toLowerCase().split(' ');

    setFilteredVideos(
      videos.filter((video) => {
        const searchableContent = (
          video.title +
          '' +
          video.channelName +
          '' +
          video.keywords.join(' ')
        ).toLowerCase();

        return newSearch.every((word) => searchableContent.includes(word));
      }),
    );
  }

  return (
    <>
      <Router>
        <Header
          searchVideos={searchVideos}
          handleInput={handleInput}
          userScrollDown={userScrollDown}
          theme={theme}
          toggleTheme={toggleTheme}
        />
        <Routes>
          <Route
            path='/'
            element={
              <HomePage
                filteredVideos={filteredVideos}
                setFilteredVideos={setFilteredVideos}
              />
            }
          />
          <Route path='/watch/:id' element={<WatchPage />} />
          <Route
            path='*'
            element={
              <h1 style={{ color: 'var(--text-primary)' }}> Page Not Found </h1>
            }
          />
        </Routes>
      </Router>
    </>
  );
}

export default App;
