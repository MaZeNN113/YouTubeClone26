import './VideoSuggestColumn.css';
import VideoSuggestCard from './VideoSuggestCard.jsx';

function VideoSuggestColumn({ restVideos }) {
  return (
    <>
      <div className='videos-column'>
        {restVideos.map((video) => {
          return <VideoSuggestCard key={video.id} video={video} />;
        })}
      </div>
    </>
  );
}

export default VideoSuggestColumn;
