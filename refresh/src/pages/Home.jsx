import useTitle from '../hooks/useTitle.js';
import { BackWindow, FrontWindowWide, FrontWindowNarrow } from '../components/ChatWindows.jsx';

// The home page, as in 2021: two browser windows, with a chat in the front one ("Tell me about yourself." and the reply
// that arrives a bubble at a time).
export default function Home() {
  useTitle('');
  return (
    <div className="home">
      <h1 className="sr-only">Anisa Anuar</h1>
      <div className="windows">
        <div className="window back">
          <BackWindow />
        </div>
        <div className="window front wide">
          <FrontWindowWide />
        </div>
        <div className="window front narrow">
          <FrontWindowNarrow />
        </div>
      </div>
    </div>
  );
}
