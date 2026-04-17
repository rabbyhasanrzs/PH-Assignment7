import { useParams } from 'react-router-dom';
import { Phone, MessageSquare, Video, Clock, Archive, Trash2, Edit } from 'lucide-react';

const FriendDetails = ({ friends, addEntry }) => {
  const { id } = useParams();
  const friend = friends.find(f => f.id === parseInt(id));

  if (!friend) return <div className="p-20 text-center">Friend not found.</div>;

  const handleAction = (type) => {
    addEntry({
      id: Date.now(),
      friendName: friend.name,
      type: type,
      date: new Date().toLocaleDateString(),
      icon: type === 'Call' ? <Phone /> : type === 'Text' ? <MessageSquare /> : <Video />
    });
  };

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left Column */}
      <div className="bg-white p-6 rounded-2xl shadow-sm  h-fit">
        <img src={friend.picture} className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-indigo-50" />
        <h2 className="text-2xl font-bold text-center mb-1">{friend.name}</h2>
        <p className="text-center text-indigo-600 font-medium mb-4 capitalize">{friend.status}</p>
        <p className="text-gray-600 text-sm text-center mb-6 italic">"{friend.bio}"</p>
        
        <div className="space-y-3">
          <button className="w-full flex items-center justify-center gap-2 py-2 bg-gray-50 text-gray-700 border rounded-lg   hover:bg-gray-100">
            <Clock size={18} /> Snooze 2 Weeks
          </button>
          <button className="w-full flex items-center justify-center gap-2 py-2 bg-gray-50 text-gray-700 rounded-lg border hover:bg-gray-100">
            <Archive size={18} /> Archive
          </button>
          <button className="w-full flex items-center justify-center gap-2 py-2 bg-red-50 text-red-600 rounded-lg border border-red-100 hover:bg-red-100">
            <Trash2 size={18} /> Delete
          </button>
        </div>
      </div>

      {/* Right Column */}
      <div className="lg:col-span-2 space-y-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-xl shadow-sm text-center">
            <p className="text-xs text-gray-500 uppercase">Days Since</p>
            <p className="text-2xl font-bold">{friend.days_since_contact}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm text-center">
            <p className="text-xs text-gray-500 uppercase">Goal</p>
            <p className="text-2xl font-bold">{friend.goal}d</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm text-center">
            <p className="text-xs text-gray-500 uppercase">Next Due</p>
            <p className="text-sm font-bold mt-2">{friend.next_due_date}</p>
          </div>
        </div>

        <div className="bg-indigo-600 p-6 rounded-2xl text-white flex justify-between items-center">
          <div>
            <h3 className="font-bold">Relationship Goal</h3>
            <p className="text-indigo-100">Contact every {friend.goal} days</p>
          </div>
          <button className="p-2 bg-indigo-500 rounded-lg"><Edit size={20} /></button>
        </div>

        <div className="bg-white p-6 rounded-2xl  shadow-sm">
          <h3 className="font-bold mb-4">Quick Check-In</h3>
          <div className="grid grid-cols-3 gap-4">
            <button onClick={() => handleAction('Call')} className="flex flex-col items-center gap-2 p-4 bg-green-50 text-green-700 rounded-xl hover:bg-green-100 transition">
              <Phone /> <span>Call</span>
            </button>
            <button onClick={() => handleAction('Text')} className="flex flex-col items-center gap-2 p-4 bg-blue-50 text-blue-700 rounded-xl hover:bg-blue-100 transition">
              <MessageSquare /> <span>Text</span>
            </button>
            <button onClick={() => handleAction('Video')} className="flex flex-col items-center gap-2 p-4 bg-purple-50 text-purple-700 rounded-xl hover:bg-purple-100 transition">
              <Video /> <span>Video</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FriendDetails;