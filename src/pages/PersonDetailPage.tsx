import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin } from 'lucide-react';
import { getImageUrl } from '../services/tmdbAPI';

interface PersonDetails {
  id: number;
  name: string;
  biography: string;
  profile_path: string;
  birthday: string;
  place_of_birth: string;
  popularity: number;
  known_for_department: string;
}

interface Movie {
  id: number;
  title?: string;
  name?: string;
  poster_path: string;
  backdrop_path: string;
  overview: string;
  vote_average: number;
  vote_count: number;
  release_date?: string;
  first_air_date?: string;
  popularity: number;
  genre_ids: number[];
  character?: string;
  job?: string;
}

const API_KEY = '41ee980e4b5f05f6693fda00eb7c4fd4';

export const PersonDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [person, setPerson] = useState<PersonDetails | null>(null);
  const [filmography, setFilmography] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPersonDetails = async () => {
      try {
        setLoading(true);

        // Fetch person details
        const personResponse = await fetch(
          `https://api.themoviedb.org/3/person/${id}?api_key=${API_KEY}`
        );
        const personData = await personResponse.json();
        setPerson(personData);

        // Fetch person's filmography (combined credits)
        const creditsResponse = await fetch(
          `https://api.themoviedb.org/3/person/${id}/combined_credits?api_key=${API_KEY}`
        );
        const creditsData = await creditsResponse.json();
        
        // Sort by popularity and take top 20
        const sortedFilmography = (creditsData.cast || [])
          .filter((item: any) => item.poster_path)
          .sort((a: any, b: any) => (b.popularity || 0) - (a.popularity || 0))
          .slice(0, 20);
        
        setFilmography(sortedFilmography);
      } catch (error) {
        console.error('Error fetching person details:', error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchPersonDetails();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!person) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Person not found</h1>
          <Link to="/" className="inline-block px-6 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const age = person.birthday
    ? Math.floor((new Date().getTime() - new Date(person.birthday).getTime()) / (365.25 * 24 * 60 * 60 * 1000))
    : null;

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-2 py-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition font-medium mb-4"
          >
            <ArrowLeft size={20} />
            Back
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-2 py-3">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Profile */}
          <div className="md:col-span-1">
            <div className="sticky top-4">
              {person.profile_path ? (
                <img
                  src={getImageUrl(person.profile_path)}
                  alt={person.name}
                  className="w-full rounded-xl shadow-2xl mb-6"
                />
              ) : (
                <div className="w-full h-96 bg-gradient-to-br from-purple-900 to-pink-900 rounded-xl shadow-2xl mb-6 flex items-center justify-center text-7xl">
                  👤
                </div>
              )}

              <div className="bg-dark-card p-6 rounded-lg">
                <h1 className="text-2xl font-bold text-white mb-4">{person.name}</h1>
                
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="text-gray-400 mb-1">Department</p>
                    <p className="text-white font-semibold">{person.known_for_department}</p>
                  </div>

                  {person.birthday && (
                    <div>
                      <div className="flex items-center gap-2 text-gray-400 mb-1">
                        <Calendar size={16} />
                        <span>Birth Date</span>
                      </div>
                      <p className="text-white font-semibold">{new Date(person.birthday).toLocaleDateString()}</p>
                      {age && <p className="text-gray-400 text-xs">{age} years old</p>}
                    </div>
                  )}

                  {person.place_of_birth && (
                    <div>
                      <div className="flex items-center gap-2 text-gray-400 mb-1">
                        <MapPin size={16} />
                        <span>Place of Birth</span>
                      </div>
                      <p className="text-white font-semibold">{person.place_of_birth}</p>
                    </div>
                  )}

                  <div>
                    <p className="text-gray-400 mb-1">Popularity</p>
                    <div className="w-full bg-dark-hover rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                        style={{ width: `${Math.min(person.popularity, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Details and Filmography */}
          <div className="md:col-span-2">
            {/* Biography */}
            {person.biography && (
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-white mb-4 gradient-text">Biography</h2>
                <p className="text-gray-300 leading-relaxed">{person.biography}</p>
              </div>
            )}

            {/* Filmography */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-8 gradient-text">
                Filmography ({filmography.length})
              </h2>

              {filmography.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                  {filmography.map((item) => (
                    <Link
                      key={item.id}
                      to={item.title ? `/movie/${item.id}` : `/tv/${item.id}`}
                      className="group cursor-pointer"
                    >
                      <div className="relative overflow-hidden rounded-lg bg-dark-card mb-3 shadow-md hover:shadow-lg transition-shadow h-80">
                        <div className="w-full h-full bg-dark-hover">
                          {item.poster_path ? (
                            <img
                              src={getImageUrl(item.poster_path)}
                              alt={item.title || item.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-6xl bg-gradient-to-br from-purple-900 to-pink-900">
                              🎬
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="px-1">
                        <h3 className="font-semibold text-white text-sm group-hover:text-purple-400 transition line-clamp-2">
                          {item.title || item.name}
                        </h3>
                        <p className="text-purple-300 text-xs font-medium mt-1 line-clamp-1">
                          {item.character || item.job || new Date(item.release_date || item.first_air_date || '').getFullYear()}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-center py-12">No filmography available</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
