import React, { useState } from 'react'
import { useUser } from '../context/UserContext'
import { Users, Share, MessageCircle, Heart, Play, Plus } from 'lucide-react'

const Social = () => {
  const { user, watchlist } = useUser()
  const [activeTab, setActiveTab] = useState('feed')

  // Mock social data - in real app this would come from API
  const mockFriends = [
    {
      id: '1',
      name: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
      activity: 'Watched "The Last of Us" S1E1',
      time: '2 hours ago',
      content: {
        title: 'The Last of Us',
        poster: 'https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg'
      }
    },
    {
      id: '2',
      name: 'Mike Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
      activity: 'Added "Dune: Part Two" to watchlist',
      time: '4 hours ago',
      content: {
        title: 'Dune: Part Two',
        poster: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg'
      }
    },
    {
      id: '3',
      name: 'Emma Davis',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
      activity: 'Recommended "Oppenheimer"',
      time: '1 day ago',
      content: {
        title: 'Oppenheimer',
        poster: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg'
      }
    }
  ]

  const mockWatchParties = [
    {
      id: '1',
      host: 'Sarah Johnson',
      movie: 'Avatar: The Way of Water',
      time: 'Tonight 8:00 PM',
      participants: ['You', 'Mike Chen', 'Emma Davis'],
      poster: 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg'
    },
    {
      id: '2',
      host: 'Mike Chen',
      movie: 'Top Gun: Maverick',
      time: 'Saturday 7:30 PM',
      participants: ['You', 'Sarah Johnson'],
      poster: 'https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg'
    }
  ]

  const tabs = [
    { id: 'feed', name: 'Activity Feed', icon: Users },
    { id: 'parties', name: 'Watch Parties', icon: Play },
    { id: 'friends', name: 'Friends', icon: Heart },
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
          Social Hub
        </h1>
        <p className="text-lg text-text-secondary">
          Connect with friends, share recommendations, and watch together
        </p>
      </div>

      {/* Sign In Prompt */}
      {!user && (
        <div className="bg-surface rounded-lg p-6 mb-8 text-center">
          <Users size={48} className="text-accent mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text-primary mb-2">
            Sign in to connect with friends
          </h3>
          <p className="text-text-secondary mb-4">
            Join the community to share recommendations and watch together
          </p>
          <button className="bg-accent text-bg px-6 py-2 rounded-lg font-medium hover:bg-accent/90 transition-colors duration-base">
            Sign In
          </button>
        </div>
      )}

      {/* Tab Navigation */}
      {user && (
        <>
          <div className="flex space-x-1 bg-surface rounded-lg p-1 mb-8">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-base flex-1 justify-center ${
                    isActive
                      ? 'bg-accent text-bg'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <Icon size={16} />
                  <span className="hidden sm:block">{tab.name}</span>
                </button>
              )
            })}
          </div>

          {/* Tab Content */}
          {activeTab === 'feed' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-text-primary">
                  Recent Activity
                </h2>
                <button className="flex items-center space-x-2 text-accent hover:text-accent/80 transition-colors duration-base text-sm">
                  <Share size={16} />
                  <span>Share Activity</span>
                </button>
              </div>

              <div className="space-y-4">
                {mockFriends.map((friend) => (
                  <div key={friend.id} className="bg-surface rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <img
                        src={friend.avatar}
                        alt={friend.name}
                        className="w-10 h-10 rounded-full"
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-medium text-text-primary">
                            {friend.name}
                          </span>
                          <span className="text-text-secondary text-sm">
                            {friend.time}
                          </span>
                        </div>
                        <p className="text-text-secondary text-sm mb-3">
                          {friend.activity}
                        </p>
                        
                        <div className="flex items-center space-x-3">
                          <img
                            src={friend.content.poster}
                            alt={friend.content.title}
                            className="w-12 h-18 rounded object-cover"
                          />
                          <span className="text-text-primary font-medium">
                            {friend.content.title}
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-4 mt-3 pt-3 border-t border-bg">
                          <button className="flex items-center space-x-1 text-text-secondary hover:text-accent transition-colors duration-base text-sm">
                            <Heart size={14} />
                            <span>Like</span>
                          </button>
                          <button className="flex items-center space-x-1 text-text-secondary hover:text-accent transition-colors duration-base text-sm">
                            <MessageCircle size={14} />
                            <span>Comment</span>
                          </button>
                          <button className="flex items-center space-x-1 text-text-secondary hover:text-accent transition-colors duration-base text-sm">
                            <Plus size={14} />
                            <span>Add to Watchlist</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'parties' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-text-primary">
                  Watch Parties
                </h2>
                <button className="bg-accent text-bg px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent/90 transition-colors duration-base">
                  Create Party
                </button>
              </div>

              <div className="space-y-4">
                {mockWatchParties.map((party) => (
                  <div key={party.id} className="bg-surface rounded-lg p-6">
                    <div className="flex items-start space-x-4">
                      <img
                        src={party.poster}
                        alt={party.movie}
                        className="w-16 h-24 rounded object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-text-primary mb-1">
                          {party.movie}
                        </h3>
                        <p className="text-text-secondary text-sm mb-2">
                          Hosted by {party.host}
                        </p>
                        <p className="text-accent font-medium mb-3">
                          {party.time}
                        </p>
                        
                        <div className="flex items-center space-x-2 mb-4">
                          <span className="text-text-secondary text-sm">
                            Participants:
                          </span>
                          {party.participants.map((participant, index) => (
                            <span key={index} className="text-text-primary text-sm">
                              {participant}
                              {index < party.participants.length - 1 && ', '}
                            </span>
                          ))}
                        </div>
                        
                        <div className="flex space-x-3">
                          <button className="bg-accent text-bg px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent/90 transition-colors duration-base">
                            Join Party
                          </button>
                          <button className="border border-accent text-accent px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent hover:text-bg transition-colors duration-base">
                            Maybe Later
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'friends' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-text-primary">
                  Your Friends
                </h2>
                <button className="bg-accent text-bg px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent/90 transition-colors duration-base">
                  Find Friends
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {mockFriends.map((friend) => (
                  <div key={friend.id} className="bg-surface rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <img
                        src={friend.avatar}
                        alt={friend.name}
                        className="w-12 h-12 rounded-full"
                      />
                      <div>
                        <h3 className="font-medium text-text-primary">
                          {friend.name}
                        </h3>
                        <p className="text-text-secondary text-sm">
                          Watching 12 shows
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button className="flex-1 bg-accent text-bg py-2 px-3 rounded-lg text-sm font-medium hover:bg-accent/90 transition-colors duration-base">
                        View Profile
                      </button>
                      <button className="flex-1 border border-accent text-accent py-2 px-3 rounded-lg text-sm font-medium hover:bg-accent hover:text-bg transition-colors duration-base">
                        Message
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default Social