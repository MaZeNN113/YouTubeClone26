import { useEffect } from 'react';
import { useParams } from 'react-router';
import './WatchPage.css';
import VideoChannelInfo from './components/VideoChannelInfo/VideoChannelInfo.jsx';
import VideoSuggestColumn from './components/VideoSuggestColumn/VideoSuggestColumn.jsx';
import { videos } from '../../data/videos.js';

function WatchPage() {
  const { id } = useParams();
  const currentVideo = videos.find((video) => id === video.id);
  const restVideos = videos.filter((video) => id !== video.id);

  useEffect(() => {
    document.title = currentVideo?.title ?? 'YouTube';
  }, [currentVideo?.title]);

  return (
    <>
      <div className='watch-page'>
        <div className='video-watch'>
          <div className='video-watch-container'>
            <iframe
              className='youtube-video'
              title='NLM embedded YouTube video player example'
              src={`https://www.youtube.com/embed/${id}`}
              allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
              allowFullScreen></iframe>
          </div>

          <VideoChannelInfo currentVideo={currentVideo} />
        </div>

        <div className='videos-recommendations'>
          <VideoSuggestColumn restVideos={restVideos} />
        </div>
      </div>
    </>
  );
}

export default WatchPage;
