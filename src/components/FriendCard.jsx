
import { Link } from 'react-router-dom';

const FriendCard = ({ friend }) => {
  const statusStyles = {
    "on-track": "bg-[#D1FAE5] text-[#065F46]",
    "almost due": "bg-[#FEF3C7] text-[#92400E]",
    "overdue": "bg-[#FEE2E2] text-[#991B1B]"
  };

  return (
    <Link to={`/friend/${friend.id}`} className="bg-white rounded-2xl p-8 border border-slate-100 flex flex-col items-center text-center transition-all hover:shadow-lg">
      <img 
        src={friend.picture} 
        alt={friend.name} 
        className="w-20 h-20 object-cover rounded-full mb-4 border-2 border-slate-50 shadow-sm"
      />
      <h3 className="font-bold text-lg text-[#1E293B]">{friend.name}</h3>
      <p className="text-slate-400 text-xs mb-4">{friend.days_since_contact}d ago</p>

      {/* Categories */}
      <div className="flex gap-2 mb-3">
        {friend.tags.map(tag => (
          <span key={tag} className="bg-[#ECFDF5] text-[#059669] text-[9px] font-bold px-2 py-0.5 rounded-full uppercase">
            {tag}
          </span>
        ))}
      </div>

      {/* Status Badge */}
      <span className={`text-[9px] font-bold px-4 py-1 rounded-full uppercase tracking-tighter ${statusStyles[friend.status]}`}>
        {friend.status}
      </span>
    </Link>
  );
};

export default FriendCard;