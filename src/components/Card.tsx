import { useState } from 'react';
import type { User } from '../types';
import { ArrowDown, ArrowUp } from 'lucide-react';
import './Card.css';

interface CardProps {
  user: User;
}

export function Card({ user }: CardProps) {
  const [votes, setVotes] = useState(0);

  const handleVote = (increment: number) => {
    setVotes(votes + increment);
  };

  return (
    <div className="card">
      <div className="card-header">
        <img 
          className="card-avatar"
          src={user.picture.large} 
          alt={`${user.name.first} ${user.name.last}`}
        />
        <div className="card-user-info">
          <h2 className="card-name">
            {user.name.title} {user.name.first} {user.name.last}
          </h2>
          <p className="card-location">
            {user.location.city}, {user.location.country}
          </p>
        </div>
      </div>
      
      <div className="card-details">
        <p className="card-detail"><strong>Email:</strong> {user.email}</p>
        <p className="card-detail"><strong>Phone:</strong> {user.phone}</p>
        <p className="card-detail"><strong>Age:</strong> {user.dob.age}</p>
      </div>

      <div className="card-footer">
        <div className="card-actions">
          <button className="btn btn-upvote" onClick={() => handleVote(1)}>
            <ArrowUp />
          </button>
          <button className="btn btn-downvote" onClick={() => handleVote(-1)}>
            <ArrowDown />
          </button>
        </div>
        <div className="card-votes">
          {votes > 0 ? '+' : ''}{votes}
        </div>
      </div>
    </div>
  );
}