
import FriendCard from '../components/FriendCard';
import { Plus } from 'lucide-react';

const Home = ({ friends, loading }) => {
//   if (loading) return <div className="text-center py-20">Loading your shelf...</div>;
if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        {/* Modern CSS Spinner */}
        <div className="w-12 h-12 border-4 border-slate-200 border-t-[#1B4332] rounded-full animate-spin mb-4"></div>
        
        {/* Branded loading text */}
        <p className="text-slate-500 font-medium animate-pulse">
          Tending to your connections...
        </p>
      </div>
    );
  }

  return (
    
    <div className="pb-20 bg-[#F8FAFC]">
      {/* Banner Section */}
      <header className="pt-16 pb-12 px-6 text-center max-w-4xl mx-auto">
        <h1 className="text-[#1E293B] text-5xl font-extrabold mb-4 tracking-tight">
          Friends to keep close in your life
        </h1>
        <p className="text-slate-500 text-sm max-w-lg mx-auto mb-8">
          Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
        </p>
        <button className="bg-[#1B4332] text-white px-6 py-2.5 rounded-md flex items-center gap-2 mx-auto font-medium shadow-sm hover:bg-[#143225]">
          <Plus size={18} /> Add a Friend
        </button>
      </header>

      {/* Stats Section */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 px-6 lg:px-12 max-w-7xl mx-auto mb-16">
        <StatCard label="Total Friends" value={friends.length} />
        <StatCard label="On Track" value={friends.filter(f => f.status === 'on-track').length} />
        <StatCard label="Need Attention" value={friends.filter(f => f.status !== 'on-track').length} />
        <StatCard label="Interactions" value="12" />
      </div>

      {/* Friends Grid (Requirement 4.0) */}
      <section className="px-6 lg:px-12 max-w-7xl mx-auto">
        <h2 className="text-xl font-bold text-[#1E293B] mb-8">Your Friends</h2>
        
        {/* The 4-column grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {friends.map(friend => (
            <FriendCard key={friend.id} friend={friend} />
          ))}
        </div>
      </section>
    </div>
  );
};

const StatCard = ({ label, value }) => (
  <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm text-center">
    <div className="text-2xl font-bold text-[#1E293B]">{value}</div>
    <div className="text-slate-400 text-xs font-medium uppercase tracking-wider">{label}</div>
  </div>
);

export default Home;