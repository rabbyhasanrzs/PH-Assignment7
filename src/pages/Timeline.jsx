import { useState } from 'react';
import { Phone, MessageSquare, Video, Filter } from 'lucide-react';

const Timeline = ({ timeline }) => {
  const [filter, setFilter] = useState('All');

  const filteredData = filter === 'All' 
    ? timeline 
    : timeline.filter(item => item.type === filter);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Timeline</h1>
        <div className="flex items-center gap-2 bg-white border px-3 py-1.5 rounded-lg">
          <Filter size={16} className="text-gray-400" />
          <select 
            className="outline-none text-sm font-medium" 
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Activities</option>
            <option value="Call">Calls Only</option>
            <option value="Text">Texts Only</option>
            <option value="Video">Video Calls Only</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {filteredData.length === 0 ? (
          <p className="text-center text-gray-400 py-10 border-2 border-dashed rounded-2xl">No interactions logged yet.</p>
        ) : (
          filteredData.map(entry => (
            <div key={entry.id} className="bg-white p-4 rounded-xl  flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-full">
                  {entry.type === 'Call' && <Phone size={20} />}
                  {entry.type === 'Text' && <MessageSquare size={20} />}
                  {entry.type === 'Video' && <Video size={20} />}
                </div>
                <div>
                  <h4 className="font-bold">{entry.type} with {entry.friendName}</h4>
                  <p className="text-xs text-gray-500">{entry.date}</p>
                </div>
              </div>
              <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">LOGGED</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Timeline;