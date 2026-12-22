import { Activities } from '../Icons';
import { EarTags } from './Badges.jsx';

export function LatestActivityCard({ title, meta, tags, more, suggestion }) {
  return (
    <div className="cl-latest">
      <div>
        <div>
          <i className="cl-disc"><Activities size={16} /></i>
          <span><b>{title}</b>{meta}</span>
        </div>
        <EarTags tags={tags} more={more} surface="White" />
      </div>
      <p>{suggestion}</p>
      <EarTags tags={tags} more={more} />
    </div>
  );
}
